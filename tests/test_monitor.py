"""纯离线回归测试，不会连接设备或监听端口。运行 python3 -B -m unittest discover -s tests"""

import io
import json
import subprocess
import unittest
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace
from unittest.mock import mock_open, patch

import monitor


def request(path, extra="", host="127.0.0.1:8765", method="GET"):
    wire = f"{method} {path} HTTP/1.1\r\nHost: {host}\r\n{extra}\r\n".encode()
    response = bytearray()
    sock = SimpleNamespace(makefile=lambda *_: io.BytesIO(wire),
                           settimeout=lambda _: None, sendall=response.extend)
    monitor.Handler(sock, ("127.0.0.1", 1), SimpleNamespace(server_port=8765))
    headers, body = bytes(response).split(b"\r\n\r\n", 1)
    return int(headers.split()[1]), headers, body


class ReadOnlyProbe(unittest.TestCase):
    def test_probe_contract(self):
        # All remote IO is replaced here, including the read of /proc/meminfo.
        commands, calls = [], []

        def run(args, **kwargs):
            commands.append(args)
            return {"nvidia-smi": "NVIDIA GB10, 0, 51",
                    "df": "1B-blocks Used\n123456 45678\n",
                    "docker": "open-webui\texited\nollama\trunning"}[args[0]]

        class Connection:
            def __init__(self, host, port, timeout):
                self.host, self.port = host, port

            def request(self, verb, path, body=None, headers=None):
                self.path = path
                calls.append((self.host, self.port, verb, path, json.loads(body) if body else None))

            def getresponse(self):
                names = ["demo:cloud"] + [f"demo:v{i}" for i in range(6)]
                payloads = {
                    "/api/tags": {"models": [{"name": name, "size": 765, "digest": "ignored",
                                              "details": {"quantization_level": "Q4_K_M"}}
                                             for name in names]},
                    "/api/ps": {"models": [{"name": "demo:v1"}]},
                    "/api/show": {"capabilities": ["tools", "vision", "ignored"], "template": "ignored"},
                }
                body = json.dumps(payloads.get(self.path, {})).encode()
                return SimpleNamespace(status=503 if self.path == "/v1/models" else 200,
                                       read=lambda size: body[:size])

            def close(self):
                pass

        mem = mock_open(read_data="MemTotal: 2000 kB\nMemAvailable: 900 kB\n")
        with patch("builtins.open", mem), patch("subprocess.check_output", run), \
                patch("http.client.HTTPConnection", Connection):
            data = monitor.snapshot(monitor.probe())
        mem.assert_called_once_with("/proc/meminfo")
        self.assertEqual([args[0] for args in commands], ["nvidia-smi", "df", "docker"])
        self.assertEqual(commands[-1][1], "ps")
        self.assertEqual({c[0] for c in calls}, {"127.0.0.1"})
        self.assertEqual({c[3] for c in calls if c[2] == "GET"},
                         {"/api/tags", "/api/ps", "/v1/models", "/"})
        posts = [c for c in calls if c[2] == "POST"]
        self.assertEqual(len(posts), 4)
        self.assertTrue(all(c[1] == 11434 and c[3] == "/api/show" for c in posts))
        self.assertNotIn({"model": "demo:cloud"}, [c[4] for c in posts])
        self.assertEqual(data["memory"], {"used": 1100 * 1024, "total": 2000 * 1024})
        self.assertEqual(data["disk"], {"used": 45678, "total": 123456})
        self.assertEqual(data["gpu"], {"name": "NVIDIA GB10", "util": 0, "temp": 51})
        self.assertEqual(data["containers"], {"ollama": "running", "webui": "stopped"})
        self.assertEqual(data["services"], {"ollama": True, "webui": True, "openai": False})
        self.assertTrue(data["models"][2]["loaded"])
        self.assertFalse(data["models"][1]["loaded"])
        self.assertEqual(data["models"][2]["capabilities"], ["tools", "vision"])
        self.assertEqual(data["models"][-1]["capabilities"], [])
        self.assertNotIn("ignored", json.dumps(data))

    def test_partial_data_and_private_fields(self):
        raw = {"gpu": "NVIDIA GB10, [N/A], 401", "disk": "none", "memory": {"MemTotal": 100},
               "containers": "ignored\trunning\nollama\tpaused", "models": [
                   {"name": "/ignored/private"}, {"name": "127.0.0.1:1234"},
                   {"name": "ignored/test:latest", "quant": "ignored", "size": -1}],
               "note": "ignored", "services": {"openai": "ignored"}}
        data = monitor.snapshot(raw)
        self.assertTrue(data["online"])
        self.assertIsNone(data["gpu"]["util"])
        self.assertIsNone(data["gpu"]["temp"])
        self.assertIsNone(data["disk"]["used"])
        self.assertIsNone(data["memory"]["used"])
        self.assertIsNone(data["services"]["openai"])
        self.assertEqual(data["containers"]["ollama"], "unknown")
        self.assertEqual(data["models"], [{"name": "test:latest", "quant": None, "loaded": None,
                                           "size": None, "capabilities": []}])
        self.assertNotIn("ignored", json.dumps(data))

    def test_failed_ssh_does_not_leak_diagnostics(self):
        compile(monitor.SCRIPT, "<probe>", "exec")
        for problem in (OSError("ignored"), subprocess.TimeoutExpired("ignored", 1),
                        subprocess.CalledProcessError(1, "ignored")):
            with patch("monitor.subprocess.run", side_effect=problem) as run:
                data = monitor.read_status()
            self.assertFalse(data["online"])
            self.assertNotIn("ignored", json.dumps(data))
            self.assertIn("ClearAllForwardings=yes", run.call_args.args[0])
            self.assertIn("BatchMode=yes", run.call_args.args[0])
            self.assertEqual(run.call_args.kwargs["input"], monitor.SCRIPT)
        with patch("monitor.subprocess.run", return_value=SimpleNamespace(stdout=b"ignored")):
            self.assertFalse(monitor.read_status()["online"])

    def test_parallel_cache_including_offline(self):
        with patch("monitor._cached", None), patch("monitor._expires", 0), \
                patch("monitor.read_status", return_value=monitor.snapshot(None)) as read, \
                patch("monitor.time.monotonic", return_value=5) as now:
            with ThreadPoolExecutor(5) as pool:
                list(pool.map(lambda _: monitor.status(), range(12)))
            now.return_value = 19
            monitor.status()
            read.assert_called_once()
            now.return_value = 20
            monitor.status()
            self.assertEqual(read.call_count, 2)


class LocalHTTP(unittest.TestCase):
    def test_offline_status_and_static(self):
        with patch("monitor.status", return_value=monitor.snapshot(None)) as read:
            code, headers, body = request("/api/status", "Origin: http://127.0.0.1:8765\r\n")
            self.assertEqual(code, 200)
            self.assertFalse(json.loads(body)["online"])
            self.assertIn(b"Cache-Control: no-store", headers)
            self.assertNotIn(b"Access-Control-Allow-Origin", headers)
            self.assertEqual(request("/", host="localhost:8765")[0], 200)
            self.assertEqual(request("/index.html?v=1")[0], 200)
            read.assert_called_once()

    def test_unauthorized_requests_never_sample(self):
        with patch("monitor.status") as read:
            for extra in ("Origin: null", "Origin: http://127.0.0.1:1234",
                          "Sec-Fetch-Site: cross-site", "Sec-Fetch-Site: same-site",
                          "Referer: http://other.invalid/", "Host: localhost:8765"):
                self.assertEqual(request("/api/status", extra + "\r\n")[0], 403)
            self.assertEqual(request("/api/status", host="other.invalid:8765")[0], 403)
            for path in ("/api/status?host=demo", "/../monitor.py", "/%2e%2e/README.md",
                         "/.git/config", "/.private.json", "/other.html",
                         "//api/status", "/unlisted.js", "/private.json"):
                self.assertEqual(request(path)[0], 404)
            for method in ("HEAD", "POST", "DELETE", "OPTIONS"):
                self.assertGreaterEqual(request("/api/status", method=method)[0], 400)
            read.assert_not_called()

    def test_reserved_ports(self):
        for port in ("3000", "11434", "0", "65536"):
            with patch("sys.argv", ["monitor.py", "--port", port]), \
                    patch("sys.stderr", io.StringIO()), patch("monitor.ThreadingHTTPServer") as server:
                with self.assertRaises(SystemExit):
                    monitor.main()
                server.assert_not_called()
