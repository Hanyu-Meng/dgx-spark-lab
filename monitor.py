#!/usr/bin/env python3
"""本机只读预览。仅在页面请求 /api/status 时采样，结果只缓存在内存。"""

import argparse
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import inspect
import json
from pathlib import Path
import re
import subprocess
import threading
import time

ROOT = Path(__file__).resolve().parent / "docs"
STATIC = {
    "/index.html": "text/html; charset=utf-8",
    "/styles.css": "text/css; charset=utf-8",
    "/lessons.js": "text/javascript; charset=utf-8",
    "/app.js": "text/javascript; charset=utf-8",
    "/mark.svg": "image/svg+xml",
    "/spark.svg": "image/svg+xml",
}
SSH = [
    "ssh", "-T", "-o", "BatchMode=yes", "-o", "ConnectTimeout=4",
    "-o", "ConnectionAttempts=1", "-o", "ClearAllForwardings=yes",
    "-o", "ForwardAgent=no", "-o", "ForwardX11=no", "-o", "ControlPath=none",
    "-o", "StrictHostKeyChecking=yes", "-o", "UpdateHostKeys=no",
    "dgx", "python3 -I -B -S -",
]


def probe():
    """在远端用标准输入执行。每项独立采集，不读取服务日志或对话。"""
    from concurrent.futures import ThreadPoolExecutor
    import http.client
    import json
    import subprocess

    def run(*cmd):
        try:
            return subprocess.check_output(
                cmd, stderr=subprocess.DEVNULL, timeout=2, text=True,
            ).strip()
        except (OSError, subprocess.SubprocessError, UnicodeError):
            return ""

    def request(path, model=None):
        # 固定回环地址，不使用系统代理，不跟随重定向。仅 /api/show 需要 POST。
        conn = http.client.HTTPConnection("127.0.0.1", 3000 if path == "/" else 11434,
                                         timeout=1.5)
        try:
            if path == "/api/show":
                conn.request("POST", path, json.dumps({"model": model}),
                             {"Content-Type": "application/json"})
            else:
                conn.request("GET", path)
            response = conn.getresponse()
            ok = 200 <= response.status < 300
            if not ok or path in ("/", "/v1/models"):
                return ok, None
            field = "capabilities" if model else "models"
            try:
                values = json.loads(response.read(2**20)).get(field)
                return True, values if isinstance(values, list) else None
            except (AttributeError, ValueError, RecursionError):
                return True, None
        except (OSError, http.client.HTTPException, UnicodeError):
            return False, None
        finally:
            conn.close()

    with ThreadPoolExecutor(max_workers=4) as pool:
        tags, ps, api, ui = [pool.submit(request, path) for path in
                             ("/api/tags", "/api/ps", "/v1/models", "/")]
        gpu = run("nvidia-smi", "--query-gpu=name,utilization.gpu,temperature.gpu",
                  "--format=csv,noheader,nounits")
        disk = run("df", "-B1", "--output=size,used", "/")
        containers = run("docker", "ps", "--all", "--filter", "name=^/(ollama|open-webui)$",
                         "--format", "{{.Names}}\t{{.State}}")
        mem = {}
        try:
            with open("/proc/meminfo") as info:
                for line in info:
                    key, _, value = line.partition(":")
                    if key in ("MemTotal", "MemAvailable"):
                        mem[key] = int(value.split()[0]) * 1024
        except (OSError, ValueError, IndexError):
            pass

        ollama, installed = tags.result()
        running = ps.result()[1]
        loaded = [m.get("name") for m in running or [] if isinstance(m, dict)]
        models, checks = [], []
        for item in installed or []:
            if not isinstance(item, dict) or not isinstance(item.get("name"), str):
                continue
            name = item["name"]
            details = item.get("details")
            entry = {
                "name": name, "size": item.get("size"),
                "quant": details.get("quantization_level") if isinstance(details, dict) else None,
                "loaded": None if running is None else name in loaded,
            }
            models.append(entry)
            if len(checks) < 4 and "cloud" not in name.lower() and not item.get("remote_host"):
                checks.append((entry, pool.submit(request, "/api/show", name)))
        for entry, future in checks:
            entry["capabilities"] = future.result()[1] or []
        return {
            "gpu": gpu, "memory": mem, "disk": disk, "containers": containers,
            "services": {"ollama": ollama, "webui": ui.result()[0], "openai": api.result()[0]},
            "models": models, "listed": installed is not None,
        }


# 不拼接网页参数。只有上面这段固定函数经 SSH 在远端内存中执行。
SCRIPT = (inspect.getsource(probe) + "\nimport json\nprint(json.dumps(probe()))\n").encode()
CAPS = ("completion", "tools", "thinking", "vision", "embedding", "audio", "speech",
        "insert", "image", "rerank")


def number(value, ceiling=2**63 - 1):
    if isinstance(value, str) and re.fullmatch(r"[0-9]{1,19}", value.strip()):
        value = int(value)
    return value if type(value) is int and 0 <= value <= ceiling else None


def snapshot(raw):
    """严格映射到网页所需字段，未知状态与零值分开。"""
    online = raw is not None
    raw = raw or {}
    name, util, temp = (raw.get("gpu", "").split(",") + ["", "", ""])[:3]
    mem = raw.get("memory", {})
    total = number(mem.get("MemTotal"))
    free = number(mem.get("MemAvailable"))
    used = total - free if total and free is not None and free <= total else None
    df = raw.get("disk", "").splitlines()
    disk = df[-1].split() if df else []
    size, taken = [number(value) for value in disk] if len(disk) == 2 else (None, None)
    if not size or taken is None or taken > size:
        size, taken = None, None

    containers = {"ollama": "unknown", "webui": "unknown"}
    for line in raw.get("containers", "").splitlines():
        container, _, state = line.partition("\t")
        label = {"ollama": "ollama", "open-webui": "webui"}.get(container)
        if label and state in ("running", "exited", "created", "dead"):
            containers[label] = "running" if state == "running" else "stopped"
    services = {}
    for key in ("ollama", "webui", "openai"):
        status = raw.get("services", {}).get(key)
        services[key] = status if isinstance(status, bool) else None

    models = []
    for item in raw.get("models", []):
        # 省略仓库命名空间，不转发任意路径、地址或服务返回的其他文本。
        model = item.get("name", "")
        if not re.fullmatch(r"(?:[\w.-]+/){0,2}[\w.-]+(?::[\w.-]+)?", model, re.ASCII):
            continue
        model = model.split("/")[-1]
        if len(model) > 128 or re.search(r"\d+\.\d+\.\d+\.\d+|^(?:sk-|ghp_|hf_)", model):
            continue
        quant = item.get("quant") or ""
        models.append({
            "name": model, "size": number(item.get("size")),
            "quant": quant if re.fullmatch(r"(?:I?Q|BF|FP?|MXFP|NVFP)\d{1,2}(?:_[A-Z0-9]+)*", quant) else None,
            "loaded": item.get("loaded") if isinstance(item.get("loaded"), bool) else None,
            "capabilities": [c for c in CAPS if c in item.get("capabilities", [])],
        })
    error = None
    if not online:
        error = "暂时无法连接设备，请检查私网和 SSH 连接。"
    elif not raw.get("listed"):
        error = "设备已连接，暂时无法读取模型列表。"
    return {
        "online": online, "at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "gpu": {"name": name.strip() if re.fullmatch(r"(?:NVIDIA )?GB10", name.strip()) else None,
                "util": number(util, 100), "temp": number(temp, 150)},
        "memory": {"total": total, "used": used}, "disk": {"total": size, "used": taken},
        "services": services, "containers": containers, "models": models, "error": error,
    }


def read_status():
    try:
        result = subprocess.run(SSH, input=SCRIPT, stdout=subprocess.PIPE,
                                stderr=subprocess.DEVNULL, timeout=12, check=True)
        raw = json.loads(result.stdout)
        if isinstance(raw, dict) and "services" in raw:
            return snapshot(raw)
    except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError, RecursionError):
        pass
    return snapshot(None)


_lock = threading.Lock()
_cached = None
_expires = 0


def status():
    global _cached, _expires
    with _lock:
        if _cached is None or time.monotonic() >= _expires:
            _cached = read_status()
            _expires = time.monotonic() + 15
        return _cached


class Handler(BaseHTTPRequestHandler):
    timeout = 6

    def log_message(self, *args):
        pass  # 不记录 URL 或浏览器信息

    def reply(self, code, body=b"", mime="text/plain"):
        self.send_response_only(code)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Content-Security-Policy", "frame-ancestors 'none'; connect-src 'self'; object-src 'none'; base-uri 'none'")
        self.send_header("Referrer-Policy", "no-referrer")
        self.end_headers()
        if body:
            self.wfile.write(body)

    def send_error(self, code, message=None, explain=None):
        self.reply(code)

    def local_request(self):
        host = self.headers.get("Host")
        port = self.server.server_port
        if host not in (f"127.0.0.1:{port}", f"localhost:{port}"):
            return False
        for field in ("Host", "Origin", "Sec-Fetch-Site", "Referer"):
            if len(self.headers.get_all(field, [])) > 1:
                return False
        origin = "http://" + host
        return (self.headers.get("Origin", origin) == origin
                and self.headers.get("Sec-Fetch-Site", "none") in ("none", "same-origin")
                and self.headers.get("Referer", origin + "/").startswith(origin + "/"))

    def do_GET(self):
        if not self.local_request():
            return self.reply(403)
        if self.requestline.split()[1].startswith("//"):
            return self.reply(404)
        if self.path == "/api/status":
            return self.reply(200, json.dumps(status()).encode(), "application/json")

        path = self.path.partition("?")[0]
        if path == "/":
            path = "/index.html"
        mime = STATIC.get(path)
        if not mime:
            return self.reply(404)
        target = ROOT / path[1:]
        try:
            if target.resolve(strict=True) != target or not target.is_file():
                return self.reply(404)
            content = target.read_bytes()
        except (OSError, RuntimeError):
            return self.reply(404)
        self.reply(200, content, mime)


def main():
    parser = argparse.ArgumentParser(description="在本机查看 DGX Spark Lab 与只读监控")
    parser.add_argument("--port", type=int, default=8765)
    port = parser.parse_args().port
    if not 1024 <= port <= 65535 or port in (3000, 11434):
        parser.error("请使用 1024–65535 之间的空闲端口，保留 3000 与 11434。")
    try:
        with ThreadingHTTPServer(("127.0.0.1", port), Handler) as server:
            print(f"本地监控 http://127.0.0.1:{port}/  按 Ctrl+C 停止。", flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except OSError:
        parser.error("无法启动本地服务，请使用 --port 选择其他空闲端口。")


if __name__ == "__main__":
    main()
