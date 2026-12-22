# DGX Spark Lab

[打开在线手册](https://hanyu-meng.github.io/dgx-spark-lab/) · [NVIDIA 原始教程](https://github.com/NVIDIA/dgx-spark-playbooks/tree/main/nvidia)

我的 DGX Spark 学习与开发工作台。可以先读中文笔记，用 10 个小练习熟悉单台 GB10，再按任务保存验证依据和实验结果。

## 两种使用方式

| 入口 | 可以做什么 | 数据位置 |
| --- | --- | --- |
| [公开网页](https://hanyu-meng.github.io/dgx-spark-lab/) 或直接打开 `docs/index.html` | 查教程、做练习、记进度、保存实验和验证结果 | 当前浏览器 |
| [Mac 本地版](http://127.0.0.1:8765/) | 以上功能，加设备、容器、服务与模型状态 | 当前浏览器和本机内存 |

### 在 Mac 上查看实时状态

需要现成的 Python 3.9+、OpenSSH、可非交互连接的 SSH 别名 `dgx` 和已验证的主机密钥。采样端使用 DGX 的系统 Python 3、nvidia-smi、df 和 Docker CLI。缺少某项读数时，页面会显示未知状态。

在仓库目录双击 **打开实验室.command**，或从终端启动。

```sh
python3 -B monitor.py
```

访问 [127.0.0.1:8765](http://127.0.0.1:8765/)。前台运行时，按 Ctrl+C 停止。如果端口已被其他应用占用，可以运行 `python3 -B monitor.py --port 8766` 并使用对应端口。启动器只打开默认端口。

### 建议的第一轮学习

1. 从「学习路线」的第一阶段开始，对照 GPU 利用率、温度、统一内存和模型加载状态。
2. 查看 Open WebUI 和 Ollama 的练习。将“网页登录成功”“模型列表可达”“能回答测试题”分开验证。
3. 在「能力清单」保存测试结果。接入编程助手前，单独检查工具调用和结果回传。
4. 用「实验记录」保存同一组任务下的输入、模型、延迟、资源峰值与结论，决定是否需要替换推理方案。

「学习中心」收录 72 篇主教程、3 篇补充笔记、3 个测试模板。总览只统计 44 篇单机参考教程。切换到“全部笔记”可搜索其他平台和补充内容。`⌘ K` 或 `Ctrl K` 可直接搜索。

## 指标和边界

- **学习进度** 由自己标记。模型不会因为阅读教程或标记完成而更新参数。
- **模型声明** 是 Ollama 元数据中的能力。服务可达表示 HTTP 检查通过。只有手动写入验证证据，才标为“手动验证”。
- **运行监控** 在本地页面可见时每 20 秒发起一次只读采样。同一进程会将结果缓存在内存 15 秒。趋势图最多保留当前页面最近 30 个采样。断连显示未知，未运行推理时 GPU 利用率可能为零。
- **统一内存** 的已用量为 Linux 报告的总量减去可用量，包含 CPU 与 GPU 使用的共享内存。GiB 与 TiB 是二进制单位。
- **隐私** GitHub Pages 不连接设备，不请求本地监控，也不上传记录。公开版、本地版、不同端口与不同浏览器的数据分别保存。通过「数据与备份」可导出 JSON，导入会替换当前记录。备份是明文，请在私人目录存放。不要在网页或仓库中记录凭据、密钥或敏感数据。同一域名与端口下的其他页面可能共享浏览器存储。
- **本地服务** 只绑定回环地址，仅供可信任的本机使用。不要转发至公网。SSH 执行固定的只读采样，不写远端文件，不启动实验、下载模型或改动容器。监控只检查两个指定容器，模型能力元数据最多查询四个本地模型。任何可以在这台 Mac 上直接发起本机 HTTP 请求的程序都可能读到采样值。

## 项目维护

`docs/` 是 GitHub Pages 静态站点，无构建步骤，无第三方前端依赖。`docs/lessons.js` 保存教程摘要、操作提醒、来源与练习，修改已有条目时保持 key 稳定以保留个人进度。`monitor.py` 仅在本地使用。

运行离线测试，不需要登录 DGX。

```sh
python3 -B -m unittest discover -s tests
```

中文笔记基于 [NVIDIA Playbooks 固定快照](https://github.com/NVIDIA/dgx-spark-playbooks/tree/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia) 独立整理。每篇附上游原文段落及相关目录。配套脚本可能面向其他平台或版本，执行前需核对路径、硬件、网络和权限。来源遵循其 [许可证](https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/LICENSE) 与 [第三方许可说明](https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/LICENSE-3rd-party)。

本项目是个人学习笔记，与 NVIDIA 官方无隶属关系。
