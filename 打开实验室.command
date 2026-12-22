#!/bin/zsh
# 仅在这台 Mac 上打开实验室。已启动时复用当前进程。
set -eu
cd -- "$(dirname -- "$0")"
url='http://127.0.0.1:8765/'
lab_ready() {
  /usr/bin/curl -q -fsS --noproxy '*' --max-time 1 "$url" 2>/dev/null |
    /usr/bin/grep -q '<title>DGX Spark Lab'
}
if lab_ready; then
  /usr/bin/open "$url"
  exit 0
fi
if ! command -v python3 >/dev/null; then
  printf '未找到 Python 3。仍可打开 docs/index.html 阅读教程。\n'
  exit 1
fi
(
  for i in {1..25}; do
    sleep 0.2
    if lab_ready; then
      /usr/bin/open "$url"
      exit 0
    fi
  done
) &
exec python3 -B monitor.py
