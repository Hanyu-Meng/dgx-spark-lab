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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L231-L260",
      "question": "网页能登录，为什么还要单独测试模型？",
      "answer": "登录只经过前端。先比对模型列表，再在获准推理时检查指定模型的正文和结束原因。空正文或只返回思考过程都需要排查。"
    },
    "practice": {
      "stage": "checked",
      "summary": "网页服务健康检查通过，模型列表一致。",
      "next": "选定模型，用一道排序题验证实际回复和结束原因。",
      "date": "2026-12-22"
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
    },
    "practice": {
      "stage": "supplement",
      "summary": "已比对原生与兼容接口的模型列表，并查询加载状态。",
      "next": "补充练习独立计数。本次未请求生成。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L27-L53",
      "question": "生成十万条标签时，如何在快模型和准模型之间选？",
      "answer": "先设最低准确率，再比较每分钟通过校验且去重后的条数。把重试与被拒绝的输出一起计入耗时。"
    },
    "lab": {
      "minutes": 6,
      "goal": "用两份假想结果，为批量分类选模型。",
      "steps": [
        {
          "title": "写验收线",
          "text": "给定人工核验正确率至少 95%，输出必须可解析。"
        },
        {
          "title": "算有效速度",
          "text": "假设甲每分钟给出 100 条，正确 92 条。乙给出 80 条，正确 78 条。两组都能解析且无重复。"
        },
        {
          "title": "考虑长输入",
          "text": "给提示、历史、检索资料和回复分别留出词元预算，超长样本另测。"
        }
      ],
      "check": "算出甲为 92%，乙为 97.5%。只有乙达到门槛，仍需实测长输入。"
    },
    "practice": {
      "stage": "checked",
      "summary": "对照了两种量化格式的模型信息。",
      "next": "用相同题集比较质量、耗时和每分钟合格条数。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L515-L534",
      "question": "并发设为 4，能保证四条请求都跑满上下文吗？",
      "answer": "不能。先看启动日志的 KV 容量，再用相同输入和输出长度测 1 路与 4 路，分别报告首词延迟、总吞吐和失败率。磁盘上有权重只说明准备完成。"
    },
    "practice": {
      "stage": "checked",
      "summary": "已核对推理镜像、权重文件和 KV 缓存预算。",
      "next": "有真实任务时按需启动，比较单路和四路的首词延迟、吞吐及缓存命中。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L410-L457",
      "question": "两次请求耗时缩短，怎样证明命中了前缀缓存？",
      "answer": "查第二轮的缓存词元数，再对比改掉前缀的请求。核对模型架构和缓存分页。格式通过 JSON Schema 校验后，还要检查取值是否符合原文。"
    },
    "lab": {
      "minutes": 6,
      "goal": "设计一组能区分缓存复用和结构化输出的请求。",
      "steps": [
        {
          "title": "固定前缀",
          "text": "把标签定义、格式和示例放在前面，最后分别放“鼓声更响”和“人声更轻”。"
        },
        {
          "title": "设置对照",
          "text": "准备第三条，把时间戳放在开头。比较分词后的公共前缀和服务端 cached-token 计数。"
        },
        {
          "title": "检查语义",
          "text": "限定方向为增强或减弱。将“人声更轻”配上“增强”，看看哪一层检查才能发现错误。"
        }
      ],
      "check": "能说明为什么格式正确仍可能错标，并列出一项缓存命中证据。"
    },
    "practice": {
      "stage": "partial",
      "summary": "运行了原文中的缓存计数和正文提取函数，另测了 JSON 格式校验。",
      "next": "用真实请求核对缓存命中与标签准确率。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L113-L156",
      "question": "有一个 GGUF 文件，能直接断定 MTP 有效吗？",
      "answer": "还要看架构和预测头、引擎版本与实际启动日志。固定量化和提示，比较关闭与开启 MTP 时的接受率和生成速度。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 GGUF 模型设计一次可复查的加速对照。",
      "steps": [
        {
          "title": "辨别文件",
          "text": "记录模型名称、量化档位、分片和是否有兼容的多词元预测权重。"
        },
        {
          "title": "核对执行位置",
          "text": "从示例找出 CUDA 编译目标和卸载层设置。列出将来需要查看的实际 GPU 层数。"
        },
        {
          "title": "隔离变量",
          "text": "固定上下文和输出长度，只改变 MTP 开关，分别记录首词与后续生成速度。"
        }
      ],
      "check": "检查表能区分编译支持、实际卸载和预测收益。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证 GPU 卸载与生成。",
      "next": "检查引擎和预测头的兼容性，再对照普通解码。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L195-L231",
      "question": "笔记本请求 localhost，推理一定在 Spark 吗？",
      "answer": "先确认客户端的运行位置与转发路径，再核对远端 llmster 的模型标识和请求时间。仅凭地址无法确认推理位置。"
    },
    "lab": {
      "minutes": 6,
      "goal": "画出笔记本 SDK 到远端模型的调用路径。",
      "steps": [
        {
          "title": "标明两端",
          "text": "把 SDK 放在客户端，把 llmster、模型文件和推理进程放在服务器。"
        },
        {
          "title": "选择路径",
          "text": "分别画已有私网直连和已授权转发。标注各自的地址归属，不调整监听范围。"
        },
        {
          "title": "设计核对",
          "text": "让两台机器使用不同的示例模型名，写出预期列表和服务端对应请求。"
        }
      ],
      "check": "能指出访问到笔记本本地模型时，哪一处证据会不一致。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证客户端到推理服务的调用。",
      "next": "在服务就绪后核对模型名和一条可判分的回答。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L315-L365",
      "question": "纯文本接口正常，图像问答失败该查哪一层？",
      "answer": "核对多模态模型、图像输入格式和服务端能否读取素材。用同一问题换两张答案不同的图片，检查回答是否随图片改变。"
    },
    "lab": {
      "minutes": 6,
      "goal": "设计 TensorRT-LLM 的分层验收表。",
      "steps": [
        {
          "title": "拆分链路",
          "text": "把容器内库加载、短文本生成、HTTP 服务和图像问答列成四行。"
        },
        {
          "title": "配对样本",
          "text": "准备“红圆”和“蓝方块”两张示意图的描述，给两张图问相同的问题。"
        },
        {
          "title": "写失败判据",
          "text": "若模型名正确、正文正常但两次都答红圆，单独记录视觉失败。"
        }
      ],
      "check": "每层都有输入和预期结果，可区分服务故障与图像未生效。"
    },
    "practice": {
      "stage": "pending",
      "summary": "缺少匹配的语言模型推理环境。",
      "next": "分别验证文本和图片请求，检查回答是否随图变化。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L128-L151",
      "question": "为什么同一个 NIM 名称隔周重跑可能不同？",
      "answer": "浮动镜像标签可能改变，实际选择的推理配置也可能不同。保存镜像摘要、模型版本和匹配的 profile，检查接口返回的模型名。"
    },
    "lab": {
      "minutes": 6,
      "goal": "整理一份可复用的 NIM 部署记录模板。",
      "steps": [
        {
          "title": "固定身份",
          "text": "将容器版本、模型 ID 和推理 profile 分栏，标出 latest 的复现风险。"
        },
        {
          "title": "分开资源",
          "text": "把权重缓存、工作区、运行内存和 KV 空间分成四项，凭据只记是否具备。"
        },
        {
          "title": "约定验证顺序",
          "text": "先确认有匹配的配置，再核对模型列表，最后检查一条短回答。"
        }
      ],
      "check": "模板能追踪版本变化，且不包含令牌或登录信息。"
    },
    "practice": {
      "stage": "pending",
      "summary": "还没有可复查的 NIM 推理结果。",
      "next": "核实镜像授权和推理配置，再检查真实回答。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L203-L218",
      "question": "多模态短问也可能耗尽内存，先看什么？",
      "answer": "统计实际图像、帧数、上下文和并发。核对服务为系统预留的空间。Super 的配置还要分开看 Mamba 状态与注意力缓存。"
    },
    "lab": {
      "minutes": 6,
      "goal": "区分 Nano Omni 和 Super 的资源预算。",
      "steps": [
        {
          "title": "明确输入",
          "text": "为一张图问答和长文本推理分别列出输入类型、最大长度、并发数。"
        },
        {
          "title": "画内存表",
          "text": "分别列权重、视觉中间结果、KV、状态缓存和系统余量，缺少的数据标待测。"
        },
        {
          "title": "准备降级顺序",
          "text": "阅读 Nano 的内存调节段落，记录减小内存比例与缩短上下文各自影响。"
        }
      ],
      "check": "能够说明两种调节如何影响可处理的请求，并指出不能照搬的后端参数。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未运行对应的 Nemotron 示例。",
      "next": "按输入类型选择模型，再核对资源预算。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L166-L242",
      "question": "草稿词元接受率越高，推理就一定越快吗？",
      "answer": "还要算生成草稿和校验的时间。用相同输出长度比较普通解码与不同草稿长度的总耗时和峰值内存。"
    },
    "lab": {
      "minutes": 6,
      "goal": "找出投机解码在什么情况下值得用。",
      "steps": [
        {
          "title": "选择路径",
          "text": "分别写出 EAGLE-3 预测头和独立草稿模型需要的额外权重。"
        },
        {
          "title": "比较假设",
          "text": "假设普通解码输出 120 词元需 6 秒，使用草稿后需 5 秒，计时范围相同。"
        },
        {
          "title": "增加对照",
          "text": "再设一个接受率更高但需 7 秒的方案，解释草稿成本的影响。"
        }
      ],
      "check": "三组速度约为 20、24、17.1 词元每秒，能选出最快方案。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证草稿与目标模型的配对。",
      "next": "固定题集，比较普通解码和投机解码的耗时及接受率。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L172-L206",
      "question": "量化后的文件变小了，如何判断能否替换原模型？",
      "answer": "检查导出配置、分词器和加载兼容性，再用未参与校准的同一测试集比较质量、吞吐与内存峰值。保留原模型用于回退。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 NVFP4 量化设计一份质量回归清单。",
      "steps": [
        {
          "title": "分两组数据",
          "text": "将短问答和长文档都纳入校准样本，再留一组互不重复的评测题。"
        },
        {
          "title": "清点产物",
          "text": "列出模型配置、权重、分词器与量化元数据，给原版和导出版分配不同目录。"
        },
        {
          "title": "制定拒收条件",
          "text": "预先指定数字精度、格式合规和长文本召回的最低要求，按任务分别比较。"
        }
      ],
      "check": "能举出一种体积下降但应拒收的情形，并指出如何切回原版。"
    },
    "practice": {
      "stage": "pending",
      "summary": "还没有本教程的校准和导出结果。",
      "next": "获准量化后，用独立测试集核验质量变化。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L128-L161",
      "question": "两台设备各有 24 GiB 可用，PAIR 能运行单个需 36 GiB 的模型吗？",
      "answer": "这类请求路由要求单台设备能独立承担一次推理。可以把不同请求分送给可用节点，无法靠路由把两块内存拼起来。"
    },
    "lab": {
      "minutes": 6,
      "goal": "在纸上给两个推理节点分配三个请求。",
      "steps": [
        {
          "title": "列出模型",
          "text": "假设甲能提供 A 和 B，乙只能提供 B，甲当前繁忙。"
        },
        {
          "title": "匹配请求",
          "text": "给 A、B、C 各发一个假想请求。先看是否有匹配模型，再看负载。"
        },
        {
          "title": "排查冲突",
          "text": "对照代理和引擎端口表，标出与原有 Ollama 冲突的默认入口，保留现有服务。"
        }
      ],
      "check": "A 只能等甲，B 可交给乙，C 缺少可用模型。"
    },
    "practice": {
      "stage": "checked",
      "summary": "已检查默认接入方案，发现服务冲突。",
      "next": "先解决接入冲突，再验证请求分配。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L441-L485",
      "question": "能返回函数代码，就说明编程助手能调用工具吗？",
      "answer": "还要追踪一次只读工具请求的名称、参数、调用标识和返回值，确认最终回答使用了结果。生成的补丁则另用单元测试检查。"
    },
    "practice": {
      "stage": "partial",
      "summary": "加法和区间截断的 7 个测试用例通过。",
      "next": "验证本地编程助手能否生成补丁并实际调用测试工具。",
      "date": "2026-12-22"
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L162-L201",
      "question": "Continue 的对话正常，为什么仍然没有行内补全？",
      "answer": "检查 autocomplete 角色绑定的模型与地址，确认插件运行在哪一端。仅验证 chat 会漏掉补全和编辑各自的配置。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为编辑器设计三条互不替代的验收用例。",
      "steps": [
        {
          "title": "明确地址",
          "text": "对照原文标出 provider、apiBase 和模型标签。Ollama 原生接口使用服务根地址。"
        },
        {
          "title": "分配角色",
          "text": "让 chat 解释求和函数，edit 把循环改为内置求和，autocomplete 补齐 return 表达式。"
        },
        {
          "title": "分开验收",
          "text": "用空列表和负数列表给出预期值，分别检查改写结果与补全结果。"
        }
      ],
      "check": "能够区分三种角色，并定位某个角色缺失时应检查的配置。"
    },
    "practice": {
      "stage": "pending",
      "summary": "还没有 Continue 的完整交互记录。",
      "next": "分别试用解释、改写和行内补全。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L184-L217",
      "question": "Mac 和 Spark 都可能显示 ARM，怎样避免编辑错机器？",
      "answer": "结合远程窗口标识、终端主机名、操作系统和项目绝对路径交叉核对。只看处理器架构或目录名称容易混淆。"
    },
    "practice": {
      "stage": "checked",
      "summary": "已核对远程终端的执行位置和工作区归属。",
      "next": "在编辑器远程窗口内修改并运行一个独立样例。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L233-L283",
      "question": "Hermes 恢复会话后记得旧回答，能证明新模型已生效吗？",
      "answer": "历史内容可以从会话中恢复。另开新会话，核对实际请求的模型 ID，并让它读取新的无敏感内容样例，检查工具结果。"
    },
    "lab": {
      "minutes": 6,
      "goal": "设计一次可追踪的 Hermes 模型切换测试。",
      "steps": [
        {
          "title": "区分两种状态",
          "text": "写下旧会话 ID 和新后端模型 ID 的占位符，标明哪项属于历史。"
        },
        {
          "title": "限制工具",
          "text": "只准备一个可读的公开样例，预设文件中的校验词为“青松”。不连接消息网关。"
        },
        {
          "title": "比较两次回答",
          "text": "分别列出恢复会话与新会话应出现的历史、工具参数、校验词和模型标识。"
        }
      ],
      "check": "能区分历史恢复、后端切换和工具回传三项证据。"
    },
    "practice": {
      "stage": "pending",
      "summary": "未验证 Hermes 的工具调用。",
      "next": "选择兼容后端，分别测试工具回传和历史恢复。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L232-L323",
      "question": "OpenClaw 网关在线，却找不到模型，如何查？",
      "answer": "核对接口类型和模型清单中的完整名称，再查网关默认模型的提供方前缀。用新会话确认请求发往指定服务。"
    },
    "lab": {
      "minutes": 6,
      "goal": "将一个假想的服务模型映射到网关。",
      "steps": [
        {
          "title": "抄写标识",
          "text": "假设原生列表给出 demo:small，兼容端点给出 lab/demo，保留冒号和斜杠。"
        },
        {
          "title": "写出映射",
          "text": "分别拼出 ollama/demo:small 与 vllm/lab/demo，给每条记录标注相应的基址类型。"
        },
        {
          "title": "限制长度",
          "text": "假设总窗口 8192，给回复预留 1024。把模板、工具和历史一起算入输入。"
        }
      ],
      "check": "算出输入最多 7168 词元，并能说明为何不能随意省略提供方。"
    },
    "practice": {
      "stage": "pending",
      "summary": "还没有网关与模型联调结果。",
      "next": "用新会话确认实际使用的模型和回复。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L402-L430",
      "question": "沙箱可以调用模型，怎样检查权限有没有开得过宽？",
      "answer": "逐条核对允许与拒绝记录。预期能访问指定推理服务，同时无关出口和项目外写入应被限制。没有测试记录的权限标为未知。"
    },
    "lab": {
      "minutes": 6,
      "goal": "在纸上审查一个最小权限的沙箱方案。",
      "steps": [
        {
          "title": "列必要动作",
          "text": "一个摘要助手只需读取样例、访问指定模型、写入报告目录。"
        },
        {
          "title": "补充反例",
          "text": "列出写入源材料和访问未批准服务两个动作，预期均拒绝。"
        },
        {
          "title": "匹配日志",
          "text": "给网络动作记录目标与 allow 或 deny，给文件动作记录路径范围与结果。"
        }
      ],
      "check": "权限表有三项允许与两项拒绝，完全不需要重启 Docker。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证隔离策略，示例涉及系统改动。",
      "next": "在独立环境验证允许和拒绝两种行为。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L520-L533",
      "question": "计划复用已有模型，为什么还要检查 Express 默认值？",
      "answer": "Express 可能托管另一份推理服务。先查沙箱实际提供方、模型位置和资源归属，避免重复下载和常驻占用。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为常驻助手画出权限边界。",
      "steps": [
        {
          "title": "分层标注",
          "text": "把文件、进程、网络和推理分别画成一栏，标出助手需要的最小权限。"
        },
        {
          "title": "区分服务",
          "text": "比较托管推理和复用现有后端两条路径，标明谁持有模型、谁负责启动。"
        },
        {
          "title": "判断是否可用",
          "text": "给定只允许按需加载的约束，圈出会自动启动引擎的方案。"
        }
      ],
      "check": "能标出一个重复加载风险和一个需要核实的网络出口。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证沙箱中的模型调用。",
      "next": "先确认沙箱能复用已有推理服务，避免自动加载。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L384-L427",
      "question": "给助手做项目审阅，如何保留原件？",
      "answer": "提供选定的工作副本，按任务限制读写范围。先检查变更差异和测试结果，再决定是否合入。审阅材料与日历授权分开。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为四种助手任务制作权限清单。",
      "steps": [
        {
          "title": "分配资料",
          "text": "新闻摘要只给公开来源，开发给样例仓库副本，审阅给选定文档，排期给虚构空闲时段。"
        },
        {
          "title": "限定产物",
          "text": "依次要求带出处的摘要、补丁、带页码的意见和候选时段。"
        },
        {
          "title": "检查副作用",
          "text": "标出自动外发、修改原件和创建真实日程所需的额外授权。"
        }
      ],
      "check": "四个任务各有最小输入、产物和明确的权限边界。"
    },
    "practice": {
      "stage": "pending",
      "summary": "缺少已验证的配套沙箱。",
      "next": "用公开材料和工作副本检查审阅结果。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L131-L168",
      "question": "一个问题同时依赖图片和文档，怎样判断多智能体分工正确？",
      "answer": "检查调度记录是否分别调用视觉与检索工具，并把两个结果对应到最终结论。缺少任何一份证据时应说明不确定。"
    },
    "lab": {
      "minutes": 6,
      "goal": "用一条跨模态问题模拟 MCP 调度。",
      "steps": [
        {
          "title": "设计输入",
          "text": "假设图片展示蓝色包装，手册说蓝色为标准版，问题是“这是什么版本”。"
        },
        {
          "title": "拆成两步",
          "text": "视觉助手返回颜色，检索助手返回手册条文。调度者保留每步来源。"
        },
        {
          "title": "制造缺证",
          "text": "去掉手册中的颜色映射，写出此时允许的回答。"
        }
      ],
      "check": "完整证据下答标准版。缺证时只能确认颜色，不能猜版本。"
    },
    "practice": {
      "stage": "checked",
      "summary": "已检查示例的服务依赖和资源冲突。",
      "next": "在隔离环境核对任务分配与各助手返回的证据。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L124-L148",
      "question": "回答错了，怎样判断问题出在检索还是生成？",
      "answer": "先看 Monitor 中的路由和召回片段。若正确段落未被召回，查索引与查询。若证据已有而回答矛盾，查生成和引用。私有文档还要检查外部调用。"
    },
    "practice": {
      "stage": "partial",
      "summary": "样例检索最初选错场馆，加上馆名筛选后命中正确资料。",
      "next": "用公开文档验证完整问答、引用和无答案时的处理。",
      "date": "2026-12-22"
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L225-L250",
      "question": "“乙由甲创立”被提取成“乙创立甲”，JSON 会报错吗？",
      "answer": "语法检查通常发现不了关系方向错误。应将三元组还原成句子，对照证据段逐项核实，正确方向为甲创立乙。"
    },
    "practice": {
      "stage": "partial",
      "summary": "规则抽取与两跳查询通过，能追溯到原句。",
      "next": "增加模型抽取和图数据库验证，检查关系方向。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L126-L153",
      "question": "GPU 上的字符串处理快了两倍，整个任务也会快两倍吗？",
      "answer": "读取、转换、回退到 CPU 的操作和写回都影响总时间。对照时要同时记录算子时间、端到端时间和结果一致性。"
    },
    "lab": {
      "minutes": 6,
      "goal": "算出一次数据处理优化的实际收益。",
      "steps": [
        {
          "title": "建立基线",
          "text": "假设读写共 6 秒，CPU 字符串处理 4 秒，总计 10 秒。"
        },
        {
          "title": "替换算子",
          "text": "假设 cuDF 只需 2 秒，但转换增加 1 秒，其他条件不变。"
        },
        {
          "title": "检查结果",
          "text": "对含空值、大小写与重复项的小表核对行数、空值位置和分组计数。"
        }
      ],
      "check": "新流程共 9 秒，节省 10% 时间。能说明如何检查回退和结果差异。"
    },
    "practice": {
      "stage": "partial",
      "summary": "CPU 跑通字符串处理、左连接和分组，结果与预期一致。",
      "next": "用同一输入验证 GPU 版结果，分开记录转换和计算时间。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L147-L159",
      "question": "优化器给出权重向量，怎样检查它是否可行？",
      "answer": "检查求解状态、权重总和和每项边界，再依照模型中换手的定义验证约束。历史回放须隔开建模和评估时间段。"
    },
    "lab": {
      "minutes": 6,
      "goal": "用虚构权重检查约束，不涉及真实投资。",
      "steps": [
        {
          "title": "写出条件",
          "text": "三项非负，权重和为 1，每项上限为 0.5。"
        },
        {
          "title": "比较候选",
          "text": "甲为 (0.6, 0.3, 0.1)，乙为 (0.5, 0.3, 0.2)。逐项检查。"
        },
        {
          "title": "检查变化",
          "text": "以前值 (0.4, 0.4, 0.2) 为参照，按绝对变化之和的一半计算乙的换手。"
        }
      ],
      "check": "甲超上限，乙满足上述权重条件，乙的换手为 0.1。"
    },
    "practice": {
      "stage": "partial",
      "summary": "用 CPU 求解小型虚构算例，约束和尾部均值核对通过。",
      "next": "还需用 cuOpt 比对相同算例。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L142-L159",
      "question": "如何把一张演示散点图交给别人复核？",
      "answer": "同时给出图例、坐标说明、演示数据版本和可打开的副本。只有图片时无法判断颜色映射或筛选条件。"
    },
    "lab": {
      "minutes": 6,
      "goal": "对虚构散点图做一次图例与导出检查。",
      "steps": [
        {
          "title": "列出图例",
          "text": "设想两类点用蓝色和橙色区分，给每类加上文字与不同点形。"
        },
        {
          "title": "查显示范围",
          "text": "假设原图 20 点，截图只见 18 点，标注可能的裁剪或遮挡。"
        },
        {
          "title": "记录副本",
          "text": "在纸上区分只读范例和个人导出文件，注明版本与复核方式。"
        }
      ],
      "check": "读者能在灰度下分辨两类点，并知道截图缺失信息应如何标记。"
    },
    "practice": {
      "stage": "pending",
      "summary": "只整理了图例与导出说明。",
      "next": "用获准的公开演示图核对显示范围和图例。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L168-L203",
      "question": "训练损失下降，能断言 LoRA 提升了任务质量吗？",
      "answer": "用同一套未参与训练的样本，固定解码参数，比较原模型和加载适配器后的指标。容器能用 CUDA、训练能结束、质量提升需要分别留证。"
    },
    "practice": {
      "stage": "checked",
      "summary": "复核了此前的 BF16 数值测试。",
      "next": "还缺该教程的 Llama 微调与留出集评测。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L125-L163",
      "question": "为什么不能把 test_unsloth.py 当作无负担的环境检查？",
      "answer": "示例会加载模型和数据并进行 60 步训练。核对依赖、检查 GPU 可见性与启动训练应分开安排。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 Unsloth 的示例划分资源使用阶段。",
      "steps": [
        {
          "title": "识别副作用",
          "text": "从原文标出首次下载、四位权重加载、LoRA 更新与保存结果的步骤。"
        },
        {
          "title": "确定可变项",
          "text": "记录模型 ID、数据切分、序列长度、批次和训练步数。对照时只改其中一项。"
        },
        {
          "title": "识别失败",
          "text": "假设出现启动提示，随后只完成 12 步就退出，写明还缺哪些训练证据。"
        }
      ],
      "check": "能解释为什么缺少结束指标和最终产物时只能记为中断。"
    },
    "practice": {
      "stage": "checked",
      "summary": "核对过示例代码，确认验证脚本会实际训练。",
      "next": "在获准训练后核对训练结束指标和输出文件。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L237-L257",
      "question": "已有 model 目录，恢复训练还缺什么？",
      "answer": "按该配方核对配置、优化器、调度器、数据加载位置与随机数状态。解析 LATEST 的实际目标，确认各文件来自同一次运行。"
    },
    "lab": {
      "minutes": 6,
      "goal": "检查一个假想的 NeMo 断点。",
      "steps": [
        {
          "title": "记录环境",
          "text": "列出容器版本、AutoModel 提交、Spark 配方与运行编号，防止不同版本混用。"
        },
        {
          "title": "查缺失项",
          "text": "假设只有 model、config.yaml 和 optim，对照原文的示例目录列出缺项。"
        },
        {
          "title": "设计恢复测试",
          "text": "标记断点步数、预期下一批样本和学习率，写出恢复后要核对的第一条日志。"
        }
      ],
      "check": "指出缺少数据位置、随机状态与调度记录，并区分仅加载权重与完整续训。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证 AutoModel 的版本组合。",
      "next": "先核对配方与镜像，再验证检查点能否恢复。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L181-L208",
      "question": "适配器已导出，对话却没有变化，先检查什么？",
      "answer": "先核对基础模型版本、模板、适配器目录与加载日志。固定提示和随机设置，比较启用前后的输出，再决定是否合并。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 Qwen3 LoRA 准备一份验证记录。",
      "steps": [
        {
          "title": "审查 YAML",
          "text": "圈出基础模型、数据集、模板、微调方式与输出位置。将每次训练放在独立目录。"
        },
        {
          "title": "分清产物",
          "text": "分别给适配器权重、配置、学习曲线和合并模型标记用途。"
        },
        {
          "title": "制定盲测",
          "text": "把留出题的原版和适配版回答打乱，按同一规则评分，并核对通用能力。"
        }
      ],
      "check": "能在合并权重之前判断适配器是否实际加载及是否值得保留。"
    },
    "practice": {
      "stage": "pending",
      "summary": "缺少该工具的适配器训练与推理记录。",
      "next": "使用兼容容器，对照加载适配器前后的表现。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L331-L371",
      "question": "矩阵乘法加速两倍，整个模型也会快两倍吗？",
      "answer": "要看原算子所占时间和新增开销。先核对结果误差，再比较模型端到端吞吐，记录硬件架构、精度和输入形状。"
    },
    "lab": {
      "minutes": 6,
      "goal": "推算 cuTile 替换算子的理论收益。",
      "steps": [
        {
          "title": "固定基线",
          "text": "假设每次推理耗时 100 毫秒，其中矩阵乘法占 20 毫秒。"
        },
        {
          "title": "替换热点",
          "text": "在相同形状、精度和数值误差要求下，将该算子耗时减半。"
        },
        {
          "title": "检查额外成本",
          "text": "若数据布局转换多花 5 毫秒，重新估算整体耗时。"
        }
      ],
      "check": "理想耗时 90 毫秒，加上转换后为 95 毫秒，实际仍需用整模型验证。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未执行算子基准测试。",
      "next": "先核对数值误差，再测单算子和整模型速度。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L158-L183",
      "question": "为什么第一次 JAX 调用慢，后面几次快？",
      "answer": "首次可能包含编译。分开报告首次调用和稳定运行，计时结束前等待设备计算完成，再核对与 NumPy 基线的差异。"
    },
    "lab": {
      "minutes": 6,
      "goal": "设计一份公平的自组织映射计时表。",
      "steps": [
        {
          "title": "统一输入",
          "text": "固定随机种子、颜色样本、初始权重、迭代次数和数据类型。"
        },
        {
          "title": "拆分版本",
          "text": "为 NumPy、JAX 直接移植、优化版和并行版各设一行，记录首次与重复耗时。"
        },
        {
          "title": "核对输出",
          "text": "检查颜色分布与量化误差，并给异步 GPU 计算留出同步计时的位置。"
        }
      ],
      "check": "计时表能区分编译、传输和计算，同时有可比较的质量指标。"
    },
    "practice": {
      "stage": "partial",
      "summary": "跑通原文 NumPy 基线，固定种子重复计算的矩阵一致。",
      "next": "继续比较 JAX 版本的首次编译和稳定运行耗时。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L166-L202",
      "question": "抽帧间隔变大，哪些场景最容易被漏掉？",
      "answer": "持续时间短于采样间隔的动作可能完全落在两次采样之间。用有已知起止时间的片段同时统计漏检和结果延迟。"
    },
    "practice": {
      "stage": "checked",
      "summary": "已检查候选模型的输入类型，未声明视觉能力。",
      "next": "改用视觉模型和获准素材，测漏检与延迟。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L193-L235",
      "question": "第一次生成图像非常慢，究竟慢在引擎还是采样？",
      "answer": "把模型转换、引擎构建、加载和每次生成分开计时。固定模型分支、种子、分辨率和采样步数后再比较精度。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 FLUX.1 准备冷启动与重复生成对照。",
      "steps": [
        {
          "title": "选择一条路径",
          "text": "先只考虑 Schnell，保持提示词、尺寸和步数相同，给两档精度各建一行。"
        },
        {
          "title": "拆开时间",
          "text": "假设引擎构建 60 秒，首张另需 8 秒，之后每张 6 秒，计算三张图的总耗时。"
        },
        {
          "title": "核验输出",
          "text": "记录 TensorRT 版本、产物尺寸、能否打开以及是否符合提示。"
        }
      ],
      "check": "示例总耗时 80 秒。能解释为什么不能用 80 除以 3 代替稳定单张耗时。"
    },
    "practice": {
      "stage": "pending",
      "summary": "未执行 FLUX.1 推理。",
      "next": "先核对权重授权和构建空间，再分别计时。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L245-L280",
      "question": "同一视频相邻的帧分别进训练和测试会怎样？",
      "answer": "画面高度相关，容易高估泛化效果。按原视频或场景分组划分，保留时间标注，分别评估事件类别和定位误差。"
    },
    "lab": {
      "minutes": 6,
      "goal": "给图像与视频微调设计两套评测。",
      "steps": [
        {
          "title": "区分目标",
          "text": "图像分支检查目标是否出现，视频分支记录事件类别和起止时间。"
        },
        {
          "title": "按来源分组",
          "text": "假设片段 A1、A2 来自同一视频，B1 来自另一视频。划分时让 A1 和 A2 同组。"
        },
        {
          "title": "比较基线",
          "text": "图像报告误报和漏报，视频对齐事件后计算时间差，两条路径都保留微调前结果。"
        }
      ],
      "check": "能够定位一处数据泄漏，并给出每种任务对应的验收量。"
    },
    "practice": {
      "stage": "pending",
      "summary": "缺少多模态微调和对照结果。",
      "next": "明确素材授权与训练范围，按来源划分测试集。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L392-L407",
      "question": "ComfyUI 导出的 JSON 打开后看不到连线，是文件坏了吗？",
      "answer": "先看它是带 nodes 和 links 的界面工作流，还是按节点编号组织的 API 图。自动化使用 API 图，手工编辑优先选界面工作流。"
    },
    "lab": {
      "minutes": 6,
      "goal": "把一次交互生成整理为批量任务清单。",
      "steps": [
        {
          "title": "识别结构",
          "text": "对照原文找出用于界面的 workflow 和提交给 /prompt 的 API 图。"
        },
        {
          "title": "标注变量",
          "text": "在 API 图中定位提示词、种子、分辨率和保存文件名的输入，不随意改动节点引用。"
        },
        {
          "title": "追踪任务",
          "text": "给两条提示分配不同作业编号与文件名，另记工作流版本和返回的任务标识。"
        }
      ],
      "check": "能从一个输出追溯到具体参数，同时保留可视化编辑的原图。"
    },
    "practice": {
      "stage": "partial",
      "summary": "运行了官方工作流转换函数，14 个节点和 14 条连线均与样例一致。",
      "next": "用获准模型运行一次生成并检查输出。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L180-L227",
      "question": "两个概念单独都有效，放在一起却混淆，怎么定位？",
      "answer": "固定种子和构图，对照无触发词、仅 A、仅 B 和 A+B 四组。核对图片说明与触发词，检查单概念串扰和组合缺失。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为两个虚构概念设计 LoRA 组合测试。",
      "steps": [
        {
          "title": "定义概念",
          "text": "设 A 为条纹杯，B 为方格桌布。分别写清触发词和训练图片中不应绑定的背景。"
        },
        {
          "title": "构造对照",
          "text": "固定其他条件，分别生成四组提示文本，先保留无触发词的基础组。"
        },
        {
          "title": "制定评分",
          "text": "给每组列出杯子条纹、桌布方格和纹理串扰三栏，按相同规则盲评。"
        }
      ],
      "check": "若仅 A 就让桌面出现条纹，能把它归为串扰并回查样本。"
    },
    "practice": {
      "stage": "checked",
      "summary": "检查了示例中的双触发词、概念目录与导出设置。",
      "next": "获准训练后，分别评测单个概念和组合效果。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L204-L218",
      "question": "视频分析模型在本机，能直接承诺整个流程离线吗？",
      "answer": "该版本三条方案还调用远端语言模型。应列出各阶段传递的帧、字幕、摘要和问题，逐项核实实际出口。"
    },
    "lab": {
      "minutes": 6,
      "goal": "给视频检索画出数据流向。",
      "steps": [
        {
          "title": "拆开路径",
          "text": "分别写出视频问答、告警复核和实时告警，标注视觉分析与文本推理的位置。"
        },
        {
          "title": "追踪内容",
          "text": "用虚构片段模拟一次告警，给时间戳、画面描述和最终回答标注可能的接收方。"
        },
        {
          "title": "加约束",
          "text": "假设资料禁止外发，圈出需要替换或验证的端点，在确认前暂停处理。"
        }
      ],
      "check": "能明确指出三条路线共同依赖的远端阶段。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未核实资料流向与运行条件。",
      "next": "先确认数据处理边界，再用公开片段核对告警。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L180-L207",
      "question": "浏览器里能看到成图，能说明机器人整套交互正常吗？",
      "answer": "还需要分段验证语音输入、相机取景、生成与语音播放。手机扫码下载是另一条网络路径，单独检查。"
    },
    "lab": {
      "minutes": 6,
      "goal": "为 Reachy Mini 设计一次无真实拍摄的故障演练。",
      "steps": [
        {
          "title": "绘制顺序",
          "text": "把口令、转写、相机、图片生成、语音回复依次标上输入和输出。"
        },
        {
          "title": "定位故障",
          "text": "假设相机预览和图片生成正常，但没有声音，先查回复文本与音频输出。"
        },
        {
          "title": "分开共享",
          "text": "假设手机扫码失败，区分生成成功与手机无法到达图片服务两种状态。"
        }
      ],
      "check": "能指出应查看的两个不同环节，并标记必须依赖实物的步骤。"
    },
    "practice": {
      "stage": "pending",
      "summary": "缺少机器人联动验证。",
      "next": "需有实物和获准素材，再分段测试语音、取景和输出。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L178-L200",
      "question": "无界面模式下，怎么判断训练真的开始了？",
      "answer": "检查任务名、物理后端、迭代计数和检查点变化。仿真器能启动只说明环境可用，策略质量还要用固定场景单独评估。"
    },
    "lab": {
      "minutes": 6,
      "goal": "阅读 Isaac Lab 的两条启动示例并设计日志判据。",
      "steps": [
        {
          "title": "核对任务",
          "text": "找出 Isaac-Velocity-Rough-H1、物理引擎和训练库，确认两条示例的共同部分。"
        },
        {
          "title": "找出差异",
          "text": "圈出可视化选项 none 和 kit，说明无显示器时要保留哪些进度记录。"
        },
        {
          "title": "设计复测",
          "text": "固定地形和目标速度，给未训练策略与训练后策略分别记录速度误差和摔倒次数。"
        }
      ],
      "check": "能区分环境初始化、训练迭代和策略效果三类证据。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未运行仿真与策略训练。",
      "next": "需具备仿真环境和训练许可，再核对迭代及复测指标。",
      "date": "2026-12-22"
    }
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
    },
    "review": {
      "date": "2026-12-22",
      "lines": "L205-L219",
      "question": "GPU 利用率为零，能确认模型已从内存卸载吗？",
      "answer": "利用率只反映采样窗口内的计算。对照同一时间的模型驻留列表、计算进程和统一内存可用量，避免将空闲误判为卸载。"
    },
    "practice": {
      "stage": "partial",
      "summary": "验证了监控页面并完成两次间隔采样。",
      "next": "还有待验证交互式工作负载与监控曲线的对应关系。",
      "date": "2026-12-22"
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L241-L273",
      "question": "SSH 能执行命令，但浏览器打不开页面，应从哪里查？",
      "answer": "先确认主机身份，再检查服务器本机能否访问服务，最后看客户端路径与地址。只有最后一段失败时，重点检查访问路径。"
    },
    "lab": {
      "minutes": 6,
      "goal": "用三个假设结果定位网页连接问题。",
      "steps": [
        {
          "title": "核对身份",
          "text": "假定远程命令返回预期主机和架构，将 SSH 标为通过。"
        },
        {
          "title": "检查服务",
          "text": "假定主机本地 HTTP 返回成功，而客户端请求超时，分别记下结果。"
        },
        {
          "title": "缩小范围",
          "text": "检查客户端是否把自己的回环地址当作服务器，以及当前私网路径是否有效。"
        }
      ],
      "check": "将问题定位到客户端访问路径，保留原有 SSH 与端口配置。"
    },
    "practice": {
      "stage": "pass",
      "summary": "两次完成远程登录和只读命令，执行位置核对一致。",
      "next": "可用于检查远程任务的执行环境。",
      "date": "2026-12-22"
    }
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
    "flags": [],
    "review": {
      "date": "2026-12-22",
      "lines": "L281-L304",
      "question": "Tailscale 显示在线，SSH 仍然拒绝登录，是否需要重装？",
      "answer": "先区分网络可达、SSH 身份认证与目标目录权限。对照已授权的主机别名和账号，按具体失败层处理。"
    },
    "lab": {
      "minutes": 6,
      "goal": "把远程文件访问拆成三层检查。",
      "steps": [
        {
          "title": "检查网络",
          "text": "为已授权设备记录在线或离线。离线时后续层次标为未知。"
        },
        {
          "title": "检查命令",
          "text": "假设远程只读命令成功，记录认证已通过。若认证失败，不推断文件权限。"
        },
        {
          "title": "检查路径",
          "text": "假设同步提示目标目录不可写，先查目录归属和已授权范围，保留网络配置。"
        }
      ],
      "check": "能解释在线、已认证和允许写入为何是三个独立结论。"
    },
    "practice": {
      "stage": "pass",
      "summary": "两次完成远程命令和文件传输，传输前后的文件哈希一致。",
      "next": "可用于取回少量结果并验证文件完整性。",
      "date": "2026-12-22"
    }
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
    ],
    "review": {
      "date": "2026-12-22",
      "lines": "L90-L110",
      "question": "Brev 的 Compute 能看到设备，为什么成员仍然无法进入？",
      "answer": "组织内的设备注册与成员的 SSH 授权分开管理。核对所选组织、目标设备、账号映射与访问授权，不自动扩大权限。"
    },
    "lab": {
      "minutes": 6,
      "goal": "给一个虚构共享团队做授权核对表。",
      "steps": [
        {
          "title": "记录归属",
          "text": "假定设备登记在甲组织，使用者当前选择了乙组织，标出首个不一致。"
        },
        {
          "title": "确认授权",
          "text": "分别列出可见设备、获准成员、映射的 Linux 账号和 SSH 端口。只填虚构值。"
        },
        {
          "title": "验证目标",
          "text": "写出成功后应看到的主机身份，给未获授权的成员标注不可用。"
        }
      ],
      "check": "能够区分组织选错、资源未登记和缺少个人授权三种情况。"
    },
    "practice": {
      "stage": "pending",
      "summary": "尚未验证团队登记和成员访问。",
      "next": "仅在有团队授权与共享需求时验证。",
      "date": "2026-12-22"
    }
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
