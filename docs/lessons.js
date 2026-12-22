window.LAB_LESSONS = [
  {
    "key": "playbook-open-webui",
    "title": "用 Open WebUI 与 Ollama 对话",
    "method": "教程把 Ollama 和 Open WebUI 打包到同一容器。读懂网页和模型服务之间的连接后，可以核对浏览器中的模型列表与回复。",
    "tip": "一体化容器中的 Ollama 与独立服务可能同时出现。接入前核对网页连接的后端和容器名，避免启动或删除同名容器。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-open-webui/README.md?plain=1#L355-L369",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-open-webui",
      "open-webui"
    ],
    "flags": [
      "端口或容器冲突"
    ],
    "lab": {
      "minutes": 6,
      "goal": "在已有的 Open WebUI 中核对模型来源，设计一条可判分的对话测试。练习不提交消息，不加载模型。",
      "steps": [
        {
          "title": "区分浏览器和推理服务",
          "text": "在客户端打开已获授权的 Open WebUI 页面。浏览器连接网页，网页后端再向模型服务发出请求。登录成功只能验证第一段链路。"
        },
        {
          "title": "核对模型名称",
          "text": "查看模型选择器，记录一个公开模型的名称和版本标签。若有对应后端列表，比较两个名称。若不同，先确认网页是否使用展示别名、权限过滤或多个后端。"
        },
        {
          "title": "写下测试题与预期答案",
          "text": "在纸上写“把 12、7、19 从小到大排列，只输出 JSON 数组”。预期正文为 [7,12,19]。将来获得推理结果时，分别检查正文是否非空、能否解析、顺序是否正确。"
        }
      ],
      "check": "能写出“网页可用、模型可选、回复正确”各自需要的证据。尚未实际推理时把最后一项留作待验证。"
    }
  },
  {
    "key": "ollama",
    "title": "验证 Ollama 原生接口",
    "method": "从模型标签列表、非流式回复和分段返回三方面验证服务，检查响应中是否真的有文本。",
    "tip": "原生接口使用 /api/tags 和 /api/chat。客户端的 localhost 指向客户端自身，只有在服务所在主机或已建立本地转发时才适用。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/ollama/README.md?plain=1#L137-L183",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "补充",
    "paths": [
      "ollama"
    ],
    "flags": [],
    "lab": {
      "minutes": 5,
      "goal": "只读查询 Ollama，分清哪些模型可供选择，哪些模型此刻已载入内存。两次查询都不会生成回答。",
      "steps": [
        {
          "title": "查看可选模型",
          "text": "如果 Ollama 使用默认端口，在服务所在的 Spark 终端列出模型。只在本地核对 models 数组中的 name 和 details.quantization_level。",
          "code": "curl -q --noproxy '*' -fsS --max-time 5 http://localhost:11434/api/tags"
        },
        {
          "title": "查看已加载模型",
          "text": "在同一终端查看当前驻留内存的模型。这里的列表可能为空，空数组表示查询时没有模型驻留。",
          "code": "curl -q --noproxy '*' -fsS --max-time 5 http://localhost:11434/api/ps"
        },
        {
          "title": "对照两份结果",
          "text": "选一个完整模型标签，在两份列表中分别查找。若请求失败，先核对发起查询的是哪台设备以及服务端口，不要把错误响应当成空列表。"
        }
      ],
      "check": "能区分“服务不可达”“模型可选但未加载”“模型已加载”。两次查询都不能证明模型已经成功生成回复。"
    }
  },
  {
    "key": "playbook-llms",
    "title": "按用途选择本地模型",
    "method": "按聊天、编程、智能体或文档问答的需求，结合量化格式、生成速度和上下文开销选择模型与客户端。",
    "tip": "把对话历史、工具输出、检索片段和预计回复一起计入上下文，并为系统和其他进程预留内存。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-llms/README.md?plain=1#L27-L44",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-llms"
    ],
    "flags": []
  },
  {
    "key": "playbook-vllm",
    "title": "单机 vLLM 容量与并发调优",
    "method": "按设备、内存和权重格式选配套镜像与参数，用固定请求集逐项调整上下文上限、并发和批次大小。",
    "tip": "单次请求可用的最大长度不能保证所有并发请求都能达到该长度。分开测量首个词元延迟、单用户速度和总吞吐量。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vllm/README.md?plain=1#L515-L534",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-vllm",
      "station-vllm",
      "vllm"
    ],
    "flags": [],
    "lab": {
      "minutes": 8,
      "goal": "用一组模拟计时练习计算首个词元延迟、单请求生成速度和服务总吞吐量。无需启动 vLLM 或占用 GPU。",
      "steps": [
        {
          "title": "写下两个请求的时间点",
          "text": "假设 A、B 同时提交，各输出 101 个词元。A 在第 1 秒收到首个词元，第 6 秒结束。B 在第 2 秒收到首个词元，第 12 秒结束。"
        },
        {
          "title": "分别计算生成速度",
          "text": "首个词元到最后一个词元共 100 个间隔。分别用 100 ÷ (6 − 1) 和 100 ÷ (12 − 2) 计算 A、B 的生成速度。首个词元到达前的等待另计。"
        },
        {
          "title": "算整台服务的吞吐量",
          "text": "从同时提交开始，到较晚的请求完成，计算两个请求总计输出多少词元，再除以这段墙钟时间。将来实测时保持模型、输入和输出长度一致，仅改变并发数。"
        }
      ],
      "check": "A、B 首个词元延迟分别为 1 秒与 2 秒，生成速度分别为 20 与 10 词元/秒。整批总吞吐量约为 16.83 词元/秒。这些数字只来自练习。"
    }
  },
  {
    "key": "playbook-sglang",
    "title": "SGLang 的前缀缓存和结构化输出",
    "method": "RadixAttention 复用多轮对话的公共前缀，xGrammar 可按 JSON Schema 约束生成结果。",
    "tip": "标准注意力模型可通过后续轮次日志中的 #cached-token 验证复用，混合架构或缓存分页会使短前缀的计数仍为零。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-sglang/README.md?plain=1#L410-L429",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-sglang",
      "sglang"
    ],
    "flags": []
  },
  {
    "key": "playbook-llama-cpp",
    "title": "用 llama.cpp 加载 GGUF 模型",
    "method": "Spark 的源码构建示例采用 CUDA 目标 121a-real，llama-server 可将模型层交给 GPU，并为兼容权重开启多词元预测（MTP）。",
    "tip": "量化格式只说明权重怎样存储。使用多词元预测前还要检查模型架构、配套权重与推理引擎的支持情况。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-llama-cpp/README.md?plain=1#L113-L156",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-llama-cpp",
      "llama-cpp"
    ],
    "flags": []
  },
  {
    "key": "playbook-lm-studio",
    "title": "从笔记本调用 LM Studio",
    "method": "服务器端由无界面的 llmster 加载模型，笔记本通过 SDK 调用，也可选用 LM Link 连接。",
    "tip": "示例把 1234 端口绑定到所有网卡。评估远程访问时，先核对已有私网路径和客户端连接方式。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-lm-studio/README.md?plain=1#L153-L179",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-lm-studio",
      "lm-studio"
    ],
    "flags": []
  },
  {
    "key": "playbook-trt-llm",
    "title": "用 TensorRT-LLM 提供推理服务",
    "method": "先在容器内验证库版本和短文本生成，再用 trtllm-serve 提供兼容 OpenAI 的接口，多模态分支另测图像理解。",
    "tip": "网页示例使用主机网络和 open-webui 容器名，如已有同名容器，应跳过这部分。文中引用的 assets 目录缺失，相关文件可查 trt-llm/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-trt-llm/README.md?plain=1#L606-L635",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-trt-llm",
      "trt-llm"
    ],
    "flags": [
      "端口或容器冲突"
    ]
  },
  {
    "key": "playbook-nim-llm",
    "title": "NVIDIA NIM 模型微服务",
    "method": "使用特定模型的 NIM 容器，先查可用推理配置，再核对返回的模型名与聊天正文。",
    "tip": "示例需要 NGC 授权和独立模型缓存，估算统一内存时还需在权重占用之外预留 KV 缓存。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nim-llm/README.md?plain=1#L45-L69",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nim-llm",
      "nim-llm"
    ],
    "flags": []
  },
  {
    "key": "playbook-nemotron",
    "title": "Nemotron Nano 与 Super 单机推理",
    "method": "Nano Omni 示例用 vLLM 处理文本、图像、音频和视频，Super 的 NVFP4 权重可选 vLLM 或 TensorRT-LLM 加载。",
    "tip": "Super 的 Mamba 状态缓存与 KV 缓存分开配置，两个后端的精度设置不同，单 GPU 示例的张量并行度为 1。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nemotron/README.md?plain=1#L237-L261",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nemotron",
      "nemotron"
    ],
    "flags": []
  },
  {
    "key": "playbook-speculative-decoding",
    "title": "用投机解码降低生成延迟",
    "method": "TensorRT-LLM 可用 EAGLE-3 预测头或独立小模型先提出多个候选词元，再交由目标模型并行校验。",
    "tip": "需要匹配的权重和额外内存，可在相同提示下改变草稿长度，对照普通解码检查接受率与吞吐量。 文中引用的 assets 目录缺失，相关文件可查 speculative-decoding/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-speculative-decoding/README.md?plain=1#L298-L303",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-speculative-decoding",
      "speculative-decoding"
    ],
    "flags": []
  },
  {
    "key": "playbook-nvfp4-quantization",
    "title": "用 Model Optimizer 量化到 NVFP4",
    "method": "对 DeepSeek-R1-Distill-Llama-8B 做校准和量化，检查权重、配置与分词器，再用 TensorRT-LLM 加载 Spark 版产物。",
    "tip": "使用独立的原始权重和导出目录。保留量化前的评测结果，用同一批任务对照输出质量与速度。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nvfp4-quantization/README.md?plain=1#L257-L293",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nvfp4-quantization",
      "nvfp4-quantization",
      "station-nvfp4-quantization"
    ],
    "flags": []
  },
  {
    "key": "playbook-pair",
    "title": "用 NVIDIA PAIR 分配独立推理请求",
    "method": "PAIR 根据模型可用性和负载将每条请求交给一台机器处理，多台设备的内存无法合并给单个模型。",
    "tip": "默认 Ollama 代理会占用 11434，后端引擎从 11435 起分配端口。已有服务占用 11434 时不要直接接管。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-pair/README.md?plain=1#L484-L498",
    "group": "本地对话与推理",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-pair"
    ],
    "flags": [
      "端口或容器冲突"
    ]
  },
  {
    "key": "playbook-sglang-inference",
    "title": "DGX Station 上的 SGLang 多轮测试",
    "method": "用并发会话记录各轮用时和缓存命中，再用单会话测试排除资源竞争的影响。",
    "tip": "本篇针对 GB300（SM103）配置启动参数。GB10 请参考 playbook-sglang 的 Spark 分支。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-sglang-inference/README.md?plain=1#L28-L47",
    "group": "本地对话与推理",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-sglang-inference",
      "station-sglang-inference"
    ],
    "flags": []
  },
  {
    "key": "playbook-token-server-woa-for-station",
    "title": "DGX Station 上的多人共享推理",
    "method": "在 Windows on Arm 的 WSL2 内运行 vLLM，用批处理合并多用户请求，并以 API 令牌控制访问。",
    "tip": "本文依赖 DGX Station 和 GB300，Ubuntu 上的 GB10 无需 WSL2 或 Windows 端口转发步骤。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-token-server-woa-for-station/README.md?plain=1#L30-L62",
    "group": "本地对话与推理",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-token-server-woa-for-station"
    ],
    "flags": []
  },
  {
    "key": "playbook-cli-coding-agent",
    "title": "用 Ollama 接入命令行编程助手",
    "method": "教程通过 Ollama 启动 Claude Code、OpenCode 或 Codex CLI，再让助手补全一个 Python 函数并跑单元测试。",
    "tip": "启动程序需要能找到相应的命令行客户端。先核对模型对工具调用的支持，再检查名称、参数和工具返回值是否匹配。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-cli-coding-agent/README.md?plain=1#L441-L485",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-cli-coding-agent",
      "cli-coding-agent"
    ],
    "flags": [],
    "lab": {
      "minutes": 8,
      "goal": "设计一个有明确通过条件的编程题，用它区分回答问题、调用工具和正确处理工具结果三项能力。全程使用虚构数据。",
      "steps": [
        {
          "title": "限定任务范围",
          "text": "在纸上起草给助手的任务“补全 clamp(x, lo, hi)，返回最接近 x 且处于闭区间内的值，假定 lo ≤ hi。只给函数，不访问文件。”"
        },
        {
          "title": "先确定测试预期",
          "text": "采用区间 [2,5]，分别测试 x 为 1、2、4、5、9 的情况。再加入区间 [3,3] 和 x 为 7 的测试，检查上下限相等的边界。"
        },
        {
          "title": "模拟一次工具反馈",
          "text": "假设测试工具报告“输入 9，预期 5，实得 9”。写出助手下一步应检查的条件。若将来验证工具调用，需分别保留工具名、实际参数、工具返回和修复后的复测结果。"
        }
      ],
      "check": "前五个结果依次为 2、2、4、5、5，最后一例为 3。模拟失败指向上界处理。只看到助手声称通过测试时，工具调用仍待验证。"
    }
  },
  {
    "key": "playbook-vibe-coding",
    "title": "在 VS Code 中用 Continue 调用远程模型",
    "method": "Continue 可给对话、编辑和补全指定同一远程 Ollama，在客户端填写实际模型和原生 API 地址。",
    "tip": "使用 Ollama 原生接口时，服务根地址不加 /v1。若私网已连通，跳过面向所有网卡的监听与防火墙改动。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vibe-coding/README.md?plain=1#L162-L201",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-vibe-coding",
      "vibe-coding"
    ],
    "flags": [
      "会改动环境"
    ]
  },
  {
    "key": "playbook-vscode",
    "title": "用 VS Code 编辑远程项目",
    "method": "在 VS Code 中使用 Remote - SSH 或 NVIDIA Sync 管理远程工作区，结合窗口标识与终端环境确认编辑位置。",
    "tip": "先核对编辑器左下角的远程状态和终端所在系统。相同项目名可能对应不同设备上的文件。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vscode/README.md?plain=1#L184-L217",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-vscode",
      "vscode"
    ],
    "flags": [],
    "lab": {
      "minutes": 4,
      "goal": "确认 VS Code 中的编辑器和终端分别使用哪台设备，避免误改同名项目。只查看已有窗口，不建立新连接。",
      "steps": [
        {
          "title": "先读窗口状态",
          "text": "在客户端查看 VS Code 左下角的远程标识与当前工作区。区分本地窗口、远程 SSH 窗口和容器窗口。无需记录连接名称。"
        },
        {
          "title": "查看终端环境",
          "text": "若已有终端，在本地终端及远程窗口的集成终端分别读取系统名称和处理器架构。没有远程窗口时，先写下预期结果。",
          "code": "uname -s -m"
        },
        {
          "title": "核对两条证据",
          "text": "Apple 芯片的 Mac 通常显示 Darwin arm64，Linux 版 Spark 通常显示 Linux aarch64。若编辑器与终端指向不同环境，检查终端是否另开了远程会话。"
        }
      ],
      "check": "能说明下一次保存发生在哪个工作区、下一条命令将在哪里执行。操作系统和架构相同的两台主机仍需结合窗口状态区分。"
    }
  },
  {
    "key": "playbook-hermes-agent",
    "title": "用 Hermes 连接本地模型",
    "method": "Hermes 通过自定义兼容接口选择模型，在终端中对话、使用工具并恢复历史会话，消息网关可选。",
    "tip": "示例使用 vLLM 的 8000 端口。切换后端时要验证工具请求和结果回传，列出模型只能证明该接口可达。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-hermes-agent/README.md?plain=1#L125-L143",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-hermes-agent",
      "hermes-agent"
    ],
    "flags": []
  },
  {
    "key": "playbook-openclaw",
    "title": "为 OpenClaw 选择本地模型接口",
    "method": "在网关中选定推理服务，登记实际模型标签与上下文长度，再新建对话验证回复。",
    "tip": "Ollama 原生客户端通常填写服务根地址。兼容 OpenAI 的客户端通常使用带 /v1 的基址，需按客户端的接口类型填写。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-openclaw/README.md?plain=1#L274-L323",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-openclaw",
      "openclaw"
    ],
    "flags": []
  },
  {
    "key": "playbook-openshell",
    "title": "用 OpenShell 限制智能体权限",
    "method": "用 YAML 控制 Pi 智能体能读写哪些文件和访问哪些服务，通过日志确认推理请求放行、无关连接被拒绝。",
    "tip": "教程的准备步骤会重新配置和重启 Docker。有其他服务运行时，不宜直接执行这些步骤。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-openshell/README.md?plain=1#L147-L175",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-openshell",
      "openshell",
      "station-openshell"
    ],
    "flags": [
      "会改动环境"
    ]
  },
  {
    "key": "playbook-nemoclaw",
    "title": "用 NemoClaw 隔离常驻助手",
    "method": "把 OpenClaw 放在 OpenShell 沙箱内，将文件、进程、网络出口和推理服务的权限分开管理。",
    "tip": "DGX Spark 的 Express 路线默认托管 vLLM，可能另外下载模型。先核对推理请求的去向以及服务占用。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nemoclaw/README.md?plain=1#L520-L533",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nemoclaw",
      "nemoclaw",
      "station-nemoclaw"
    ],
    "flags": []
  },
  {
    "key": "playbook-nemoclaw-applications",
    "title": "NemoClaw 的四种任务示例",
    "method": "在已有沙箱中分别为新闻摘要、软件开发、文档审阅和日历协商设定可访问的文件、网络和任务说明。",
    "tip": "依赖运行中的 NemoClaw Classic 沙箱，开发任务宜只传项目副本，文档审阅只开放选定资料。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nemoclaw-applications/README.md?plain=1#L49-L72",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nemoclaw-applications",
      "nemoclaw-applications"
    ],
    "flags": []
  },
  {
    "key": "playbook-multi-agent-chatbot",
    "title": "让多个智能体分工处理问答",
    "method": "让 gpt-oss-120B 负责调度，通过 MCP 将编程、文档检索和图像理解分别交给专门的智能体。",
    "tip": "默认方案约需 120 GB 内存并使用主机 3000 端口，须先核对统一内存余量和端口占用。文中引用的 assets 目录缺失，相关文件可查 multi-agent-chatbot/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-multi-agent-chatbot/README.md?plain=1#L47-L148",
    "group": "编程与智能体",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-multi-agent-chatbot",
      "multi-agent-chatbot"
    ],
    "flags": [
      "端口或容器冲突"
    ]
  },
  {
    "key": "playbook-dgx-station-ai-skills",
    "title": "DGX Station 的智能体技能",
    "method": "dgx-assist 先识别硬件和软件版本，再检索固定版本的官方指南、预检运行方案并请求批准。",
    "tip": "文档的检测流程针对 GB300（计算能力 10.3）。GB10 的计算能力为 12.1，不能沿用文中的 MIG 配置或推理条件。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-dgx-station-ai-skills/README.md?plain=1#L245-L281",
    "group": "编程与智能体",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-dgx-station-ai-skills",
      "station-ai-skills"
    ],
    "flags": []
  },
  {
    "key": "playbook-local-coding-agent",
    "title": "在 DGX Station 上连接 Claude Code",
    "method": "示例用 Ollama 启动 Claude Code，并通过已加载模型的 CONTEXT 列检查实际上下文长度。",
    "tip": "示例中的单次会话参数仅在该次交互生效，不能据此推断其他客户端的上下文，也不要套用宿主机 systemd 配置。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-local-coding-agent/README.md?plain=1#L172-L230",
    "group": "编程与智能体",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-local-coding-agent",
      "station-local-coding-agent"
    ],
    "flags": []
  },
  {
    "key": "playbook-healthcare-agent",
    "title": "用合成病历演示医疗智能体",
    "method": "OpenShell 为多个智能体限制外部访问，协调者分配合成 FHIR 病历的查询与检查任务。",
    "tip": "演示仅面向 DGX Station，默认另启 Ollama 占用 11434，且演示数据和结论仅供研究。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-healthcare-agent/README.md?plain=1#L92-L118",
    "group": "编程与智能体",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-healthcare-agent",
      "station-healthcare-agent"
    ],
    "flags": [
      "端口或容器冲突"
    ]
  },
  {
    "key": "playbook-living-home",
    "title": "用 Home Assistant 审核家庭自动化",
    "method": "在 Living Home 中选定设备、审核规则，再触发真实的设备状态变化并查看 Home Assistant 执行记录。",
    "tip": "教程面向 Windows ARM64 的 RTX Spark，需要已有 Home Assistant，手动运行单个动作会跳过规则触发条件。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-living-home/README.md?plain=1#L117-L149",
    "group": "编程与智能体",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-living-home"
    ],
    "flags": []
  },
  {
    "key": "playbook-ai-hub",
    "title": "让多台设备共享推理服务",
    "method": "把智能体和项目文件留在笔记本上，通过 Tailscale 调用常开的推理主机，先查模型列表再验证实际回复。",
    "tip": "文档针对 Windows 版 RTX Spark。Linux 版 DGX Spark 可参考客户端与推理服务分离的做法，跳过 Windows 的操作。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-ai-hub/README.md?plain=1#L219-L287",
    "group": "编程与智能体",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-ai-hub"
    ],
    "flags": []
  },
  {
    "key": "playbook-rag-ai-workbench",
    "title": "用 AI Workbench 构建检索问答",
    "method": "按问题选择检索路径，检查回答是否相关、是否有证据支持，必要时重新生成，并在 Monitor 中查看过程。",
    "tip": "示例要求 NVIDIA 和 Tavily 的 API 凭据，若希望资料全程留在本地，需要另外确认检索和推理的去向。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-rag-ai-workbench/README.md?plain=1#L84-L114",
    "group": "知识检索与数据",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-rag-ai-workbench",
      "rag-ai-workbench"
    ],
    "flags": [
      "涉及外部服务"
    ],
    "lab": {
      "minutes": 10,
      "goal": "用两段虚构资料做一次检索问答练习，定位引用错误和无证据回答。无需建立向量库或调用外部 API。",
      "steps": [
        {
          "title": "为两段资料编号",
          "text": "记下 A“甲馆周二至周日开放，周一闭馆”，B“乙馆周一开放，周二闭馆”。先写下问题“甲馆周一开吗？”和“甲馆门票多少钱？”"
        },
        {
          "title": "选证据再作答",
          "text": "对第一问先按馆名筛选，再查星期。给回答标注片段编号。第二问中即使两段资料都被检索出来，也要检查是否出现票价信息。"
        },
        {
          "title": "区分两类失败",
          "text": "假设第一问只找到了 B，标记为检索遗漏。若找到了 A 却答“周一开放”，标记为回答与证据矛盾。分别统计检索命中和回答正确次数。"
        }
      ],
      "check": "第一问答“甲馆周一闭馆［A］”，第二问答“资料未提及票价”。能解释为什么检索到相关文字也可能无法作答。"
    }
  },
  {
    "key": "playbook-txt2kg",
    "title": "从文档提取知识图谱",
    "method": "将文档分块，用模型提取主语、谓语、宾语三元组，审核后写入 ArangoDB 或 Neo4j，再查询实体间的关系。",
    "tip": "默认配置会启动 Ollama 并映射 11434。若该端口已被占用，先评估后端复用方案，并单独检查三元组的 JSON 格式和证据。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-txt2kg/README.md?plain=1#L205-L238",
    "group": "知识检索与数据",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-txt2kg",
      "station-txt2kg",
      "txt2kg"
    ],
    "flags": [
      "端口或容器冲突"
    ],
    "lab": {
      "minutes": 9,
      "goal": "从三句虚构事实手工构建最小知识图谱，练习合并同名实体、保留证据和检查关系方向。无需数据库或模型。",
      "steps": [
        {
          "title": "给原句编号",
          "text": "写下 S1“青松实验室简称青松”，S2“青松维护北斗数据集”，S3“北斗数据集收录雨声片段”。先约定把简称统一到完整名称。"
        },
        {
          "title": "写出有方向的边",
          "text": "按“主语、关系、宾语、证据”的顺序写两条记录。第一条为“青松实验室，维护，北斗数据集，S1 和 S2”。第二条从北斗数据集出发。"
        },
        {
          "title": "沿图谱回答问题",
          "text": "从青松实验室沿“维护”再沿“收录”走两步，找出声音类型。再尝试回答“谁录制了雨声？”并检查现有关系是否真的包含录制者。"
        }
      ],
      "check": "图中有 3 个实体和 2 条事实边。能追溯到雨声片段，也能解释为什么无法从维护方推断录制者。"
    }
  },
  {
    "key": "playbook-cuda-x-data-science",
    "title": "用 CUDA-X 加速 pandas 和机器学习",
    "method": "两个 Notebook 分别用 cuDF 处理大量字符串，用 cuML 加速 LinearSVC、UMAP 和 HDBSCAN。",
    "tip": "文中引用的 assets 目录缺失。此版本的两个 Notebook 位于 cuda-x-data-science/assets/，使用前应核对 RAPIDS 与 Python 版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-cuda-x-data-science/README.md?plain=1#L65-L70",
    "group": "知识检索与数据",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-cuda-x-data-science",
      "cuda-x-data-science"
    ],
    "flags": []
  },
  {
    "key": "playbook-portfolio-optimization",
    "title": "用 cuOpt 求解投资组合优化问题",
    "method": "以 cuML 生成收益场景，用 cuOpt 求解带持仓与换手约束的均值与条件风险价值优化问题，再回测调仓策略。",
    "tip": "示例需至少 40 GB 空闲内存，Notebook 须选择 Portfolio Optimization 内核，避免误用默认环境。 文中引用的 assets 目录缺失，相关文件可查 portfolio-optimization/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-portfolio-optimization/README.md?plain=1#L147-L159",
    "group": "知识检索与数据",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-portfolio-optimization",
      "portfolio-optimization"
    ],
    "flags": []
  },
  {
    "key": "playbook-single-cell",
    "title": "单细胞数据可视化示例",
    "method": "文档介绍 RAPIDS-singlecell 与 Scanpy 风格的 GPU 数据可视化环境。",
    "tip": "示例面向 128 GB Spark，要求至少 40 GB 空闲内存，附带容器脚本会发布多个宿主机端口。 文中引用的 assets 目录缺失，相关文件可查 single-cell/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-single-cell/README.md?plain=1#L53-L66",
    "group": "知识检索与数据",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-single-cell",
      "single-cell"
    ],
    "flags": []
  },
  {
    "key": "playbook-topic-modeling",
    "title": "用 BERTopic 分析大规模文本主题",
    "method": "先生成句向量，再用 cuML 加速 UMAP 降维和 HDBSCAN 聚类，输出关键词、主题热图和文档分布图。",
    "tip": "教程硬件表只列出 DGX Station，将流程迁至 Spark 前需按语料和向量规模重新估算内存。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-topic-modeling/README.md?plain=1#L243-L262",
    "group": "知识检索与数据",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-topic-modeling",
      "station-topic-modeling"
    ],
    "flags": []
  },
  {
    "key": "station-rec-sys",
    "title": "DGX Station 的两阶段推荐系统",
    "method": "用双塔模型编码用户与商品，经 FAISS 召回后用 LightGBM 重排，再对服务做并发测试。",
    "tip": "这是 Station 独立示例。借鉴召回与排序的分工时，应分别衡量候选覆盖率、排序质量和响应时间。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/station-rec-sys/README.md?plain=1#L16-L34",
    "group": "知识检索与数据",
    "system": "DGX Station",
    "kind": "补充",
    "paths": [
      "station-rec-sys"
    ],
    "flags": []
  },
  {
    "key": "playbook-pytorch-fine-tune",
    "title": "用 PyTorch 容器微调 Llama",
    "method": "在 NVIDIA PyTorch 容器中比较 3B 全量监督微调、8B LoRA 和 70B 四位 QLoRA 的训练配置。",
    "tip": "本快照的训练脚本在 nvidia/pytorch-fine-tune/assets/，第 165 行给的路径多了 playbook- 前缀，单机也可跳过 Swarm 部分。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-pytorch-fine-tune/README.md?plain=1#L161-L189",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-pytorch-fine-tune",
      "pytorch-fine-tune"
    ],
    "flags": [],
    "lab": {
      "minutes": 10,
      "goal": "给单台 Spark 的 LoRA 试验做一次容量预估和环境预检。只读硬件信息，不拉取镜像、不安装依赖、不训练。",
      "steps": [
        {
          "title": "确认主机与驱动",
          "text": "在 Spark 主机的终端读取处理器架构、GPU 型号和驱动版本。核对目标为 aarch64 和 GB10。若字段缺失，先记为待确认。",
          "code": "uname -m\nnvidia-smi --query-gpu=name,driver_version --format=csv,noheader"
        },
        {
          "title": "估算基础权重",
          "text": "假设有 80 亿个参数，每个参数用两字节保存。先换算为十进制 GB，再列出尚未计入的激活值、梯度、优化器状态、缓存与系统占用。LoRA 冻结的基础权重仍占空间。"
        },
        {
          "title": "核对候选环境",
          "text": "在纸上列出 NVIDIA NGC PyTorch 镜像标签、ARM64 支持、GB10 的 sm_121 支持和所需驱动。缺少任一项证据时留空。再注明首轮希望核对的损失、可训练参数数目和内存峰值。"
        }
      ],
      "check": "仅基础权重约 16 GB。能解释为何权重放得下仍可能无法训练，并区分镜像兼容性检查与实际训练成功。"
    }
  },
  {
    "key": "playbook-unsloth",
    "title": "用 Unsloth 验证单卡微调",
    "method": "以四位加载的 Phi-3.5-mini-instruct 为基础训练 LoRA，再按任务替换模型、数据和训练参数。",
    "tip": "附带的 test_unsloth.py 会实际下载数据并训练 60 步，完成指标和损失走势可用于检查训练链路。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-unsloth/README.md?plain=1#L125-L145",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-unsloth",
      "unsloth"
    ],
    "flags": []
  },
  {
    "key": "playbook-nemo-fine-tune",
    "title": "用 NeMo AutoModel 微调开源模型",
    "method": "用 Spark 专用配置对 Llama 或 Qwen 进行 LoRA 或 QLoRA 微调，每次运行独立保存检查点。",
    "tip": "文中的 Spark 内存修复晚于 26.08 镜像发布。核对教程指定的 AutoModel 代码版本与镜像组合。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nemo-fine-tune/README.md?plain=1#L120-L137",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-nemo-fine-tune",
      "nemo-fine-tune"
    ],
    "flags": []
  },
  {
    "key": "playbook-llama-factory",
    "title": "用 LLaMA Factory 微调 Qwen3",
    "method": "用 YAML 配置 Qwen3-4B 的 LoRA 监督微调，检查适配器、损失曲线和对话结果，再决定是否合并权重。",
    "tip": "文档在宿主机虚拟环境安装 PyTorch。重度训练可先评估兼容 GB10 的 NGC 容器，再迁移训练配置。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-llama-factory/README.md?plain=1#L149-L208",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-llama-factory",
      "llama-factory"
    ],
    "flags": []
  },
  {
    "key": "playbook-cutile-kernels",
    "title": "用 cuTile 实现与评测 GPU 算子",
    "method": "先用 TileGym 测试注意力、矩阵乘法等单个算子，再替换模型算子，对照 PyTorch 基线测量端到端吞吐量。",
    "tip": "架构调优示例区分 sm_121 与 sm_103，GB10 对应 sm_121。先核对容器中的 Tile IR 支持。文中引用的 assets 目录缺失，相关文件可查 cutile-kernels/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-cutile-kernels/README.md?plain=1#L433-L457",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-cutile-kernels",
      "cutile-kernels"
    ],
    "flags": []
  },
  {
    "key": "playbook-jax",
    "title": "用 JAX 加速数组计算",
    "method": "先写 NumPy 自组织映射基线，再比较 JAX 移植、优化和 GPU 并行版本。",
    "tip": "对同一组随机颜色数据核对训练结果和耗时，教程中的 marimo 容器还会发布宿主机 8080 端口。 文中引用的 assets 目录缺失，相关文件可查 jax/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-jax/README.md?plain=1#L158-L183",
    "group": "训练与算子",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-jax",
      "jax"
    ],
    "flags": []
  },
  {
    "key": "playbook-fine-tuning",
    "title": "如何选择微调方法",
    "method": "按数据规模、参数更新范围和奖励信号，在 LoRA、QLoRA、全量微调和强化学习之间做选择。",
    "tip": "本篇面向 GeForce RTX 和 RTX PRO，只讲选型，Spark 的容器与验证脚本见 playbook-unsloth。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-fine-tuning/README.md?plain=1#L125-L133",
    "group": "训练与算子",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-fine-tuning"
    ],
    "flags": []
  },
  {
    "key": "playbook-kernel-dev-ft",
    "title": "用 Triton 优化微调算子",
    "method": "用 PyTorch Profiler 定位瓶颈，再用 Triton 融合 RMSNorm 和交叉熵运算，并核对前向结果与反向梯度。",
    "tip": "示例基于 DGX Station，短序列时融合算子可能更慢，GB10 上要重新测量端到端吞吐和峰值内存。 文中引用的 assets 目录缺失，相关文件可查 station-kernel-dev-ft/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-kernel-dev-ft/README.md?plain=1#L564-L571",
    "group": "训练与算子",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-kernel-dev-ft",
      "station-kernel-dev-ft"
    ],
    "flags": []
  },
  {
    "key": "playbook-nanochat",
    "title": "用 nanochat 从头训练对话模型",
    "method": "从 BPE 分词器、FP8 预训练到对话监督微调，最终用训练报告和聊天样例检查模型。",
    "tip": "文档只列出 DGX Station，默认 d24 训练时长和批量不能直接套用到 Spark。 文中引用的 assets 目录缺失，相关文件可查 station-nanochat/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nanochat/README.md?plain=1#L174-L181",
    "group": "训练与算子",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-nanochat",
      "station-nanochat"
    ],
    "flags": []
  },
  {
    "key": "playbook-nvfp4-pretraining",
    "title": "用 Megatron Bridge 比较 NVFP4 与 BF16 预训练",
    "method": "用模拟数据对照两种精度训练 Llama 3.1 8B 的速度，混合精度方案保留最后四层为 BF16。",
    "tip": "原文在 GB300 上测得的 NVFP4 峰值为 207.8 GB，超出 128 GB 机型的内存容量。模拟数据只能用于评估计算表现。文中引用的 assets 目录缺失，相关文件可查 station-nvfp4-pretraining/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nvfp4-pretraining/README.md?plain=1#L38-L53",
    "group": "训练与算子",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-nvfp4-pretraining",
      "station-nvfp4-pretraining"
    ],
    "flags": []
  },
  {
    "key": "playbook-live-vlm-webui",
    "title": "摄像头画面的实时视觉问答",
    "method": "设置视觉模型服务，按帧间隔抽样，结合场景描述、推理延迟和内存占用评估效果。",
    "tip": "先核对模型和接口是否支持图片输入。仅通过文本聊天无法验证视觉能力。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-live-vlm-webui/README.md?plain=1#L166-L185",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-live-vlm-webui",
      "live-vlm-webui"
    ],
    "flags": [],
    "lab": {
      "minutes": 7,
      "goal": "用虚拟场景设计实时视觉问答评测，比较抽帧频率和处理延迟。无需打开摄像头、上传图片或调用模型。",
      "steps": [
        {
          "title": "设定可核对的画面",
          "text": "画三个方框，依次放入红色圆形、蓝色方形、空白。给每帧同一个问题“画面中有什么形状和颜色？没有物体就答空白”。记下三个标准答案。"
        },
        {
          "title": "估算采样负载",
          "text": "假设摄像头每秒 30 帧，每 60 帧取 1 帧。模拟串行服务每次处理需 3 秒且从不丢帧。对比输入间隔和处理耗时，判断队列是否会增长。"
        },
        {
          "title": "尝试降低采样率",
          "text": "改成每 120 帧取 1 帧，再计算一次。思考只出现 1 秒的物体可能怎样被漏掉。将来评估时分别记录画面采集时间、回答时间和内容是否正确。"
        }
      ],
      "check": "两种间隔为 2 秒和 4 秒。前者会积压，后者在给定假设下可以跟上，但可能错过短暂事件。文本问答成功无法证明视觉输入有效。"
    }
  },
  {
    "key": "playbook-multi-modal-inference",
    "title": "用 TensorRT 加速 FLUX.1 文生图",
    "method": "在 NVIDIA PyTorch 容器中比较 FLUX.1 Dev 与 Schnell 的多种精度推理，通过输出图像和 TensorRT 版本确认流程。",
    "tip": "教程提示 Schnell 的 FP16 原生导出需要超过 48 GB 可用内存，需按当时剩余的统一内存估算。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-multi-modal-inference/README.md?plain=1#L193-L235",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-multi-modal-inference",
      "multi-modal-inference"
    ],
    "flags": []
  },
  {
    "key": "playbook-vlm-finetuning",
    "title": "微调图像与视频理解模型",
    "method": "图像示例用 LoRA 和 GRPO 微调 Qwen3.5-9B 识别野火，视频示例对 InternVL3.5-8B 做全量监督微调，输出驾驶事件信息。",
    "tip": "视频全量训练要求 128 GB 档位，启动脚本还会使用宿主机网络并挂载 Docker 套接字，不宜直接运行。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vlm-finetuning/README.md?plain=1#L49-L55",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-vlm-finetuning"
    ],
    "flags": [
      "会改动环境"
    ]
  },
  {
    "key": "playbook-comfyui",
    "title": "用 ComfyUI 编排图像和视频生成",
    "method": "可视化编辑器使用含节点和连线的工作流，自动化请求使用 API 图，选择文件时先分清用途。",
    "tip": "优先阅读保留 NGC PyTorch 的容器分支。首档 Wan 720p 样例峰值约 80 GB，另须给已运行的服务留空间。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-comfyui/README.md?plain=1#L299-L315",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-comfyui",
      "comfy-ui",
      "station-comfyui"
    ],
    "flags": []
  },
  {
    "key": "playbook-flux-finetuning",
    "title": "用 LoRA 定制 FLUX.2 Klein 图像生成",
    "method": "给不同概念分别配置图片、描述和触发词，用 AI Toolkit 训练 LoRA，再用 ComfyUI 检查多个概念能否组合。",
    "tip": "脚本按物理内存给 128 GB 机器选择 9B 模型，实际可用内存还要扣除现有服务的占用。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-flux-finetuning/README.md?plain=1#L196-L226",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-flux-finetuning"
    ],
    "flags": []
  },
  {
    "key": "flux-finetuning",
    "title": "FLUX.1 的 DreamBooth LoRA",
    "method": "为每个概念建立单独的图片目录，在 data.toml 中配好触发词，再对照微调前后结果。",
    "tip": "本篇基于 FLUX.1-dev 12B。FLUX.2 Klein 的配置和权重由另一个目录维护，不能混用。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/flux-finetuning/README.md?plain=1#L122-L156",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "补充",
    "paths": [
      "flux-finetuning"
    ],
    "flags": []
  },
  {
    "key": "playbook-vss",
    "title": "用 VSS 检索视频、问答与告警",
    "method": "VSS 在本地用 Cosmos Reason 2 分析画面，再结合远程语言模型完成问答、告警核验或实时告警。",
    "tip": "三种示例都依赖远程语言模型，处理私有视频前需核对外发内容，并跳过教程中持续清理系统缓存的操作。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vss/README.md?plain=1#L204-L218",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-vss",
      "vss"
    ],
    "flags": [
      "涉及外部服务"
    ]
  },
  {
    "key": "playbook-spark-reachy-photo-booth",
    "title": "Reachy Mini 多模态照相亭",
    "method": "把语音识别、对话、相机取景、图片生成和语音合成接成一轮本地交互。",
    "tip": "示例需要 Reachy Mini 和本地图形会话。远程终端无法单独验证相机与机器人的联动。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-spark-reachy-photo-booth/README.md?plain=1#L115-L125",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-spark-reachy-photo-booth",
      "reachy-photo-booth",
      "spark-reachy-photo-booth"
    ],
    "flags": [
      "需要外设"
    ]
  },
  {
    "key": "playbook-isaac",
    "title": "Isaac Sim 仿真与 Isaac Lab 强化学习",
    "method": "将仿真器构建接入 Isaac Lab，让 H1 机器人在崎岖地形上学习速度控制。",
    "tip": "无显示器分支可从日志核对任务名称和训练进度。编译工具链、训练和可视化都需另外规划资源。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-isaac/README.md?plain=1#L178-L200",
    "group": "视觉、音视频与机器人",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-isaac",
      "isaac"
    ],
    "flags": []
  },
  {
    "key": "playbook-gr00t",
    "title": "用 Isaac GR00T 学习机器人动作",
    "method": "在 LIBERO Spatial 数据上训练 GR00T N1.6 的动作头和投影层，用开环轨迹误差检查预测动作。",
    "tip": "示例的全局批量 128 针对 DGX Station 的 GB300，开环误差也不能直接换算为任务完成率。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-gr00t/README.md?plain=1#L30-L47",
    "group": "视觉、音视频与机器人",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-gr00t",
      "station-gr00t"
    ],
    "flags": []
  },
  {
    "key": "playbook-visual-gen-ai",
    "title": "组合 FLUX.2 与 LTX-2 工作流",
    "method": "先生成静帧，再把图像交给视频模型，分开测试两个阶段后再组合工作流。",
    "tip": "本文的桌面工具面向 RTX 系列。DGX Spark 的容器和资源需求优先看 ComfyUI 专篇。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-visual-gen-ai/README.md?plain=1#L120-L154",
    "group": "视觉、音视频与机器人",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-visual-gen-ai"
    ],
    "flags": []
  },
  {
    "key": "playbook-video-gen-guide",
    "title": "从分镜到可控视频",
    "method": "用 Blender 约束构图和首尾帧，在 ComfyUI 中用 LTX-2.3 生成视频，最后做超分辨率处理。",
    "tip": "示例面向 Windows 上的 RTX 平台，Linux ARM64 可参考分镜思路，需另查节点与模型兼容性。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-video-gen-guide/README.md?plain=1#L123-L166",
    "group": "视觉、音视频与机器人",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-video-gen-guide"
    ],
    "flags": []
  },
  {
    "key": "playbook-video-producer",
    "title": "在 DaVinci Resolve 中检索并剪辑素材",
    "method": "Hermes 对素材做转录和视觉分析，按描述检索镜头，组装可编辑时间线并导出五种画幅。",
    "tip": "示例依赖 128 GB 的 RTX Spark、Windows 11 ARM64 和 Resolve Studio 授权。Linux 上可参考素材处理和剪辑流程。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-video-producer/README.md?plain=1#L14-L38",
    "group": "视觉、音视频与机器人",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-video-producer"
    ],
    "flags": []
  },
  {
    "key": "playbook-aec-proposal",
    "title": "从建筑任务书到图文提案",
    "method": "Hermes 在沙箱内提取固定项目的需求，脚本核验后交由 FreeCAD 建模、Blender 渲染、ComfyUI 处理外景图。",
    "tip": "示例依赖 Windows 11 ARM64 和 DGX Station GB300，不能照搬到 Ubuntu 上的 GB10。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-aec-proposal/README.md?plain=1#L31-L88",
    "group": "视觉、音视频与机器人",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-aec-proposal"
    ],
    "flags": []
  },
  {
    "key": "playbook-dgx-dashboard",
    "title": "从 DGX Dashboard 观察资源",
    "method": "在控制台查看 GPU 负载和 JupyterLab 会话，用同一时间段的任务日志解释占用。",
    "tip": "只参考监控部分。更新可涉及固件并触发重启，示例里的停止会话和清理也不能照搬。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-dgx-dashboard/README.md?plain=1#L205-L241",
    "group": "设备与远程访问",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-dgx-dashboard",
      "dgx-dashboard"
    ],
    "flags": [],
    "lab": {
      "minutes": 5,
      "goal": "读懂一次 GPU 和统一内存采样，区分采样时刻的活动量与设备剩余容量。只查看统计信息。",
      "steps": [
        {
          "title": "记录采样时间与 GPU 状态",
          "text": "在已有 Dashboard 查看 GPU 活动曲线，或在 Spark 终端读取利用率和温度。无法报告的字段记作未知。",
          "code": "date -u\nnvidia-smi --query-gpu=utilization.gpu,temperature.gpu --format=csv,noheader"
        },
        {
          "title": "查看系统可用内存",
          "text": "在 Spark 终端读取 Linux 的总量与可用量。用总量减去可用量估算已用内存。GB10 采用统一内存，不能将系统总内存与 GPU 容量简单相加。",
          "code": "grep -E '^(MemTotal|MemAvailable):' /proc/meminfo"
        },
        {
          "title": "比较前后两次采样",
          "text": "间隔半分钟再观察一次。若利用率下降但可用内存没变，可以提出模型仍驻留的假设，再对照只读的已加载模型列表，保留其他进程占用的可能。"
        }
      ],
      "check": "得到两组带时间的利用率、温度与可用内存记录，或明确标出缺失字段。单次 GPU 利用率为零不能证明设备空闲。"
    }
  },
  {
    "key": "playbook-connect-to-your-spark",
    "title": "从笔记本远程访问 Spark",
    "method": "教程给出 NVIDIA Sync 和手动 SSH 两条路径，局域网自动发现依赖 mDNS，跨网可使用 Tailscale。",
    "tip": "若网页打不开，分别检查主机连接、服务响应和客户端访问路径。能登录主机并不代表网页服务正常。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-connect-to-your-spark/README.md?plain=1#L101-L122",
    "group": "设备与远程访问",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-connect-to-your-spark",
      "connect-to-your-spark"
    ],
    "flags": []
  },
  {
    "key": "playbook-tailscale",
    "title": "通过 Tailscale 访问 SSH",
    "method": "把设备加入同一私网，再分别检查节点连接状态、远程命令和文件传输。",
    "tip": "对已连通的私网，先查设备在线状态和应用响应。可以跳过初始安装、重新认证和卸载步骤。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-tailscale/README.md?plain=1#L281-L304",
    "group": "设备与远程访问",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-tailscale",
      "tailscale"
    ],
    "flags": []
  },
  {
    "key": "playbook-brev",
    "title": "把计算节点注册到 Brev",
    "method": "Brev 通过组织登记设备并授予用户 SSH 访问权，控制台列出的设备和用户授权是两项独立检查。",
    "tip": "注册会引入外部管理平台与新的访问授权。只需单人私网访问时，先评估是否真的需要团队共享。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-brev/README.md?plain=1#L90-L108",
    "group": "设备与远程访问",
    "system": "单台 Spark 可参考",
    "kind": "主教程",
    "paths": [
      "playbook-brev",
      "register-to-brev",
      "station-brev"
    ],
    "flags": [
      "会改动环境"
    ]
  },
  {
    "key": "playbook-mig",
    "title": "DGX Station 的 MIG 分区",
    "method": "按 B300 的配置编号划分 GPU 实例和计算实例，使用实例标识选择运行设备。",
    "tip": "硬件表面向 DGX Station 的 B300，不能用这些编号或启停命令配置 GB10。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-mig/README.md?plain=1#L38-L55",
    "group": "设备与远程访问",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-mig",
      "station-mig"
    ],
    "flags": []
  },
  {
    "key": "playbook-multi-gpu",
    "title": "双显卡 PC 的并行推理与生成",
    "method": "分别讨论 llama.cpp 如何拆分大模型，以及 ComfyUI 如何把生成工作分给同型号显卡。",
    "tip": "机箱空间、供电和插槽带宽决定台式机方案。单台 GB10 不采用这套装机与分卡参数。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-multi-gpu/README.md?plain=1#L34-L57",
    "group": "设备与远程访问",
    "system": "其他平台",
    "kind": "主教程",
    "paths": [
      "playbook-multi-gpu"
    ],
    "flags": []
  },
  {
    "key": "playbook-connect-multiple-sparks",
    "title": "选择多台 Spark 的互连拓扑",
    "method": "根据节点数量选择直连、环形或交换机，由 NVIDIA Sync 检查物理链路后配置集群。",
    "tip": "脚本预览和正式应用分为两步。单台 Spark 无需调整集群网口、子网或节点间 SSH。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-connect-multiple-sparks/README.md?plain=1#L100-L126",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-connect-multiple-sparks"
    ],
    "flags": []
  },
  {
    "key": "playbook-connect-two-sparks",
    "title": "两台 Spark 用高速线缆直连",
    "method": "确认 QSFP 接线与逻辑接口的对应关系，再为计算通信设置独立子网。",
    "tip": "示例说明单线也可达到设计带宽。两根线时要核对四个接口，不能靠增加线缆直接推断提速。 文中引用的 assets 目录缺失，相关文件可查 connect-two-sparks/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-connect-two-sparks/README.md?plain=1#L107-L139",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-connect-two-sparks",
      "connect-two-sparks"
    ],
    "flags": []
  },
  {
    "key": "playbook-connect-three-sparks",
    "title": "三台 Spark 环形互连",
    "method": "每台设备分别连接其余两台，按物理端口和逻辑接口分配地址后验证全网通信。",
    "tip": "应逐对核对可达性，再看 NCCL 测试结果。只连通其中一对不能说明三节点环路正常。 文中引用的 assets 目录缺失，相关文件可查 connect-three-sparks/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-connect-three-sparks/README.md?plain=1#L110-L146",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-connect-three-sparks",
      "connect-three-sparks"
    ],
    "flags": []
  },
  {
    "key": "playbook-multi-sparks-through-switch",
    "title": "通过交换机扩展 Spark 集群",
    "method": "先检查交换机端口模式及协商速率，再配置高速子网并用跨机集合通信测试。",
    "tip": "该篇针对带交换机的多机集群。即便接口显示连通，协商速率仍可能低于预期。 文中引用的 assets 目录缺失，相关文件可查 multi-sparks-through-switch/assets/，使用前需核对版本。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-multi-sparks-through-switch/README.md?plain=1#L119-L163",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-multi-sparks-through-switch",
      "multi-sparks-through-switch"
    ],
    "flags": []
  },
  {
    "key": "playbook-nccl",
    "title": "用 NCCL 测量多机通信",
    "method": "按拓扑选择参与节点和管理接口，通过 MPI 启动 all_gather_perf，观察集合通信带宽。",
    "tip": "单机不需要这套 SSH 和 MPI 设置。多机排查应同时核对每台的接口、进程数与实际数据通路。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-nccl/README.md?plain=1#L149-L178",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-nccl",
      "nccl"
    ],
    "flags": []
  },
  {
    "key": "playbook-vllm-cluster",
    "title": "用 vLLM 跨 Spark 拆分一个模型",
    "method": "双节点示例让两台各承担一份张量并行计算，主节点提供 API，另一节点只参与推理。",
    "tip": "两台设备均须能访问高速互连和匹配的模型文件。单机优先看 vLLM 单设备篇。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-vllm-cluster/README.md?plain=1#L350-L366",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-vllm-cluster"
    ],
    "flags": []
  },
  {
    "key": "playbook-cupynumeric",
    "title": "用 cuPyNumeric 做跨机矩阵运算",
    "method": "Legate 通过 MPI 启动兼容 NumPy 的分布式运算，以相同尺寸的矩阵乘法比较单节点与双节点。",
    "tip": "配套示例版本要与已装库一致，启动器需要绝对路径的主机列表。双机示例还依赖共享目录和高速互连。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-cupynumeric/README.md?plain=1#L395-L419",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-cupynumeric"
    ],
    "flags": []
  },
  {
    "key": "playbook-hpc-sdk",
    "title": "用四台 Spark 运行科学计算",
    "method": "通过 MPI 和 Kokkos 在环形互联的 Spark 集群上运行 LAMMPS 测试混合精度计算。",
    "tip": "完整流程要求四台 128 GB Spark 和四条 QSFP 线，设置工具会修改路由及共享目录，单机跳过。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-hpc-sdk/README.md?plain=1#L65-L78",
    "group": "多机与通信",
    "system": "多台 Spark",
    "kind": "主教程",
    "paths": [
      "playbook-hpc-sdk"
    ],
    "flags": []
  },
  {
    "key": "playbook-connect-two-stations",
    "title": "两台 DGX Station 的双链路互连",
    "method": "通过独立控制机检查两端 CX8 链路、MTU、RoCEv2 与 GPUDirect 配置。",
    "tip": "双链路示例针对 DGX Station，部分步骤会改动系统启动参数，不适用于 GB10。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-connect-two-stations/README.md?plain=1#L129-L138",
    "group": "多机与通信",
    "system": "DGX Station",
    "kind": "主教程",
    "paths": [
      "playbook-connect-two-stations",
      "station-connect-two-stations"
    ],
    "flags": []
  },
  {
    "key": "playbook-test",
    "title": "通用发布模板",
    "method": "演示复制示例、填写元数据、登记持续集成任务。",
    "tip": "用于验证文档构建流程，无需在机器上执行。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-test/README.md?plain=1#L34-L53",
    "group": "文档模板",
    "system": "测试模板",
    "kind": "测试模板",
    "paths": [
      "playbook-test"
    ],
    "flags": []
  },
  {
    "key": "playbook-test-spark",
    "title": "Spark 发布模板",
    "method": "使用最小步骤检查 Spark 文档能否进入发布流程。",
    "tip": "这是模板，不能用作 GB10 硬件验证。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-test-spark/README.md?plain=1#L34-L53",
    "group": "文档模板",
    "system": "测试模板",
    "kind": "测试模板",
    "paths": [
      "playbook-test-spark"
    ],
    "flags": []
  },
  {
    "key": "playbook-test-station",
    "title": "Station 发布模板",
    "method": "示例将 Linux 与 Windows 的步骤按操作系统分开显示。",
    "tip": "仅用于检验文档切换逻辑，Windows 工具安装段不适用于 Linux 版 DGX Spark。",
    "url": "https://github.com/NVIDIA/dgx-spark-playbooks/blob/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/playbook-test-station/README.md?plain=1#L58-L74",
    "group": "文档模板",
    "system": "测试模板",
    "kind": "测试模板",
    "paths": [
      "playbook-test-station"
    ],
    "flags": []
  }
];
