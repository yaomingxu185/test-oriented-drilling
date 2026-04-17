const CATEGORY_ORDER = [
  "基础原理",
  "Transformer",
  "RAG",
  "智能体",
  "微调与评测",
  "推理与部署",
  "算力服务器",
  "企业落地"
];
const CATEGORY_META = {
  "基础原理": {
    "headline": "先把模型基础打稳，再刷架构和工程题。"
  },
  "Transformer": {
    "headline": "这部分更像常见笔试里的原理辨析题。"
  },
  "RAG": {
    "headline": "检索、切片、向量库和重排，是最常见的应用题组合。"
  },
  "智能体": {
    "headline": "智能体题更看流程设计、工具边界和容错。"
  },
  "微调与评测": {
    "headline": "训练、SFT、LoRA 和评测设计，是高频考点。"
  },
  "推理与部署": {
    "headline": "部署题常卡在延迟、吞吐、量化和服务稳定性。"
  },
  "算力服务器": {
    "headline": "服务器和集群题考的是大模型工程基础设施感觉。"
  },
  "企业落地": {
    "headline": "合规、流程和业务价值，是落地题的最后一层。"
  }
};
const REFERENCE_LINKS = [
  {
    "title": "本地导入题库",
    "note": "当前题库主来源，已结构化为可刷题格式。",
    "url": "./question-bank.pdf"
  },
  {
    "title": "Hugging Face Transformers 文档",
    "note": "用于校验生成、KV Cache 等基础概念。",
    "url": "https://huggingface.co/docs/transformers/en/llm_tutorial"
  },
  {
    "title": "Hugging Face PEFT LoRA 文档",
    "note": "用于校验 LoRA / PEFT 相关概念。",
    "url": "https://huggingface.co/docs/peft/en/conceptual_guides/lora"
  },
  {
    "title": "LangChain RAG 概念文档",
    "note": "用于校验 RAG 术语与流程概念。",
    "url": "https://python.langchain.com/docs/concepts/rag/"
  },
  {
    "title": "Retrieval-Augmented Generation 论文",
    "note": "RAG 原始论文。",
    "url": "https://arxiv.org/abs/2005.11401"
  },
  {
    "title": "Attention Is All You Need",
    "note": "Transformer 原始论文。",
    "url": "https://arxiv.org/abs/1706.03762"
  },
  {
    "title": "LoRA 论文",
    "note": "参数高效微调的经典来源。",
    "url": "https://arxiv.org/abs/2106.09685"
  },
  {
    "title": "QLoRA 论文",
    "note": "量化微调的经典来源。",
    "url": "https://arxiv.org/abs/2305.14314"
  }
];
const QUESTION_BANK = [
  {
    "id": 1,
    "origin": "local-question-bank",
    "meta": "题库第 1 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些情况可能导致大模型检索不准确？",
    "options": [
      {
        "label": "A",
        "text": "文档中包含大量的图片信息，而当前的文档解析器无法有效提取和理解图片内容。"
      },
      {
        "label": "B",
        "text": "使用了基于深度学习的语义搜索引擎，但模型训练数据不足，导致检索结果不准确。"
      },
      {
        "label": "C",
        "text": "文档中包含复杂的表格结构，而简单的文本解析器无法理解表格单元格之间的关系。"
      },
      {
        "label": "D",
        "text": "使用了复杂的文档解析器，导致解析速度慢，影响检索效率。"
      },
      {
        "label": "E",
        "text": "索引构建过程中使用了错误的 embedding 模型，导致语义相似度计算错误。"
      },
      {
        "label": "F",
        "text": "文档切片时，仅简单地按照字符长度进行分割，丢失了文档的语义信息。"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E",
      "F"
    ],
    "explanation": "复杂文档解析器导致解析速度慢，主要影响的是检索效率，而非检索的准确性。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 2,
    "origin": "local-question-bank",
    "meta": "题库第 2 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "关于 Qwen-Max、CosyVoice 和 moviepy 的协同使用，以下哪些说法是正确的？",
    "options": [
      {
        "label": "A",
        "text": "CosyVoice 可以将文本转换为音频。"
      },
      {
        "label": "B",
        "text": "CosyVoice 的主要功能是视频剪辑。"
      },
      {
        "label": "C",
        "text": "moviepy 可以直接将文本转换为视频。"
      },
      {
        "label": "D",
        "text": "Qwen-Max 主要用于生成视频字幕。"
      },
      {
        "label": "E",
        "text": "moviepy 可以用来获取音频文件的持续时间，用于生成字幕。"
      },
      {
        "label": "F",
        "text": "使用这三个工具的典型流程是，Qwen-Max -> CosyVoice -> moviepy。"
      }
    ],
    "answer": [
      "A",
      "E",
      "F"
    ],
    "explanation": "B.CosyVoice 主要功能是语音合成，将文本转化为语音，而不是视频剪辑;C. moviepy 是\n一个用于视频编辑的 Python 库，但它不能直接将文本转换为视频，需要结合其他操作来实\n现;D.Qwen - Max 是一个语言模型，主要用于生成文本等自然语言处理任务，而不是专门用于\n生成视频字幕，虽然可以生成字幕相关文本，但这不是其主要功能.",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 3,
    "origin": "local-question-bank",
    "meta": "题库第 3 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "小李正在使用阿里云百炼大模型服务平台开发一款 AI 语音助手 APP。为了确保 APP 能够\n顺利上线，小李在开发过程中应注意哪些事项？",
    "options": [
      {
        "label": "A",
        "text": "关注《生成式人工智能服务管理暂行办法》的最新动态，及时调整 APP 的功能和策略。"
      },
      {
        "label": "B",
        "text": "在 APP 上线前完成算法备案手续。"
      },
      {
        "label": "C",
        "text": "忽略备案要求，尽快上线抢占市场。"
      },
      {
        "label": "D",
        "text": "对用户生成的 AIGC 内容进行审核和过滤，避免传播违规信息。"
      },
      {
        "label": "E",
        "text": "收集用户数据前需获得用户明确同意，并保障用户数据安全。"
      },
      {
        "label": "F",
        "text": "在 APP 中明确告知用户该应用使用了 AIGC 技术。"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E",
      "F"
    ],
    "explanation": "c 严重错误。未备案即上线属于违法行为，将面临处罚",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 4,
    "origin": "local-question-bank",
    "meta": "题库第 4 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些因素会影响 RAG 系统的性能？",
    "options": [
      {
        "label": "A",
        "text": "硬件资源的限制"
      },
      {
        "label": "B",
        "text": "文档的质量和数量"
      },
      {
        "label": "C",
        "text": "向量数据库的类型和配置"
      },
      {
        "label": "D",
        "text": "查询语句的表达方式"
      },
      {
        "label": "E",
        "text": "所使用的预训练语言模型的大小和性能"
      },
      {
        "label": "F",
        "text": "切片方法的选择"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 5,
    "origin": "local-question-bank",
    "meta": "题库第 5 题",
    "category": "RAG",
    "difficulty": "高",
    "kind": "multiple",
    "question": "通过 Llamaindex 创建 RAG 应用，这段代码有哪些问题？\npython\nquery_engine = index.as_query_engine(\nsimilarity_top_k=3,\nstreaming=True,\nnode_postprocessors=[\nDepthScopeRank(top_n=8, model=\"gte-rerank\"),\nSimilarityPostprocessor(similarity_cutoff=1)]\n)\nresponse = query_engine.retrieve(\"需求分析使用的工具是什么？\")\nresponse.print_response_stream()",
    "options": [
      {
        "label": "A",
        "text": "query_engine 不支持 retrieve"
      },
      {
        "label": "B",
        "text": "重排选中的 chunk 数大于初步召回的 chunk 数"
      },
      {
        "label": "C",
        "text": "相似度阈值设置过高"
      },
      {
        "label": "D",
        "text": "Llamaindex 在 RAG 回答时不可以使用流式输出"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 6,
    "origin": "local-question-bank",
    "meta": "题库第 6 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些描述符合基于语义的文档切片的理念？",
    "options": [
      {
        "label": "A",
        "text": "使用机器学习模型对文档进行语义分析，并根据语义边界进行切分。"
      },
      {
        "label": "B",
        "text": "在 Chunk 中添加上下文信息，例如标题、父级列表项等。"
      },
      {
        "label": "C",
        "text": "将代码模块单独切出来，并标注其编程语言。"
      },
      {
        "label": "D",
        "text": "将文档按照固定长度进行切分。"
      },
      {
        "label": "E",
        "text": "将表格的每个单元格作为一个独立的 Chunk。"
      },
      {
        "label": "F",
        "text": "根据文档的结构，例如标题、段落、列表等进行切分"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "F"
    ],
    "explanation": "C 固定长度切片（如 512 字符）是机械式方法，会破坏句子、段落或逻辑单元的完整性，\n违背语义切片理念。D 将完整表格（或逻辑子表）作为一个 Chunk，或转换为 Markdown 等保留\n结构的格式",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 7,
    "origin": "local-question-bank",
    "meta": "题库第 7 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "multiple",
    "question": "下列关于将 AgentModule 类设计为基类的原因，正确的有哪些？\npython\nclass AgentModule():\ndef __init__(self, name: str, description: str):\nself.name = name\nself.description = description\ndef __call__(self, query:str):\nreturn self.query(query)\ndef query(self, query:str):\npass",
    "options": [
      {
        "label": "A",
        "text": "简化子类中的构造函数，减少重复代码"
      },
      {
        "label": "B",
        "text": "由于 Python 不支持多重继承，因此需要这样设计"
      },
      {
        "label": "C",
        "text": "允许每个子类定义自己的 query 方法，增加灵活性"
      },
      {
        "label": "D",
        "text": "作为一个基类，可以方便地隐藏私有属性，保护数据"
      },
      {
        "label": "E",
        "text": "提供统一的 call 方法以便通过相同的方式调用所有子类"
      },
      {
        "label": "F",
        "text": "使得多个不同的代理模块可以共享相同的接口，实现代码复用"
      }
    ],
    "answer": [
      "A",
      "C",
      "E",
      "F"
    ],
    "explanation": "B Python 支持多重继承，因此该选项的说法本身错误，设计基类与 Python 是否支持多\n重继承无关;D 基类的设计主要是为了实现代码复用和统一接口，而不是为了隐藏私有属\n性,Python 中通过命名约定来表示私有属性，与基类的设计并无直接关系",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 8,
    "origin": "local-question-bank",
    "meta": "题库第 8 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "关于大模型在文本处理中的局限性，以下哪些陈述是准确的？",
    "options": [
      {
        "label": "A",
        "text": "即使有合适的系统提示词，大模型生成的内容仍需人工复审以保证质量。"
      },
      {
        "label": "B",
        "text": "大模型技术已经完全成熟，能够无差错地执行所有文本转换和润色任务。"
      },
      {
        "label": "C",
        "text": "大模型可能在处理特定领域专业术语时出现误解。"
      },
      {
        "label": "D",
        "text": "大模型对用户查询的依赖性强，如果查询表述不清，结果可能偏离预期。"
      },
      {
        "label": "E",
        "text": "在没有明确指示的情况下，大模型可能无法自动识别源语言和目标语言。"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "大模型技术还在不断发展和完善中，存在局限性，不能无差错地执行所有文本转换和润\n色任务",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 9,
    "origin": "local-question-bank",
    "meta": "题库第 9 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在使用大语言模型时，什么是 “样例” 的作用？",
    "options": [
      {
        "label": "A",
        "text": "确定目标用户"
      },
      {
        "label": "B",
        "text": "辅助模型生成单一答案"
      },
      {
        "label": "C",
        "text": "明确限制模型的回答长度"
      },
      {
        "label": "D",
        "text": "提供有指导性的案例"
      },
      {
        "label": "E",
        "text": "设定模型的情感色彩"
      },
      {
        "label": "F",
        "text": "抽象出实现方案"
      }
    ],
    "answer": [
      "B",
      "D",
      "E"
    ],
    "explanation": "A 用户分析、C 长度控制、F 抽象方案",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 10,
    "origin": "local-question-bank",
    "meta": "题库第 10 题",
    "category": "微调与评测",
    "difficulty": "高",
    "kind": "multiple",
    "question": "在下面的代码片段中，哪些是微调大语言模型训练循环中必要的步骤？",
    "options": [
      {
        "label": "A",
        "text": "model.train ()"
      },
      {
        "label": "B",
        "text": "loss = criterion (predictions, targets)"
      },
      {
        "label": "C",
        "text": "predictions = model (inputs)"
      },
      {
        "label": "D",
        "text": "optimizer.step ()"
      },
      {
        "label": "E",
        "text": "optimizer.zero_grad ()"
      },
      {
        "label": "F",
        "text": "loss.backward ()"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 11,
    "origin": "local-question-bank",
    "meta": "题库第 11 题",
    "category": "微调与评测",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "下列哪些因素会影响大语言模型微调的效果？",
    "options": [
      {
        "label": "A",
        "text": "是否采用数据增强技术"
      },
      {
        "label": "B",
        "text": "计算资源的限制"
      },
      {
        "label": "C",
        "text": "微调数据的质量和数量"
      },
      {
        "label": "D",
        "text": "预训练模型的选择"
      },
      {
        "label": "E",
        "text": "微调持续的轮数（epochs）"
      },
      {
        "label": "F",
        "text": "微调时使用的超参数设置"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 12,
    "origin": "local-question-bank",
    "meta": "题库第 12 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "用户上传了一个包含复杂表格的 Markdown 文档，使用默认的 RAG 流程进行问答。用户提\n问关于表格中特定单元格含义的问题时，大模型经常给出错误或不相关的答案。请问以下哪些\n方案可以尝试解决这个问题？",
    "options": [
      {
        "label": "A",
        "text": "对用户提问进行预处理，提取表格相关的关键词。"
      },
      {
        "label": "B",
        "text": "在文档切片时，将表格的行列信息添加到每个单元格的 Chunk 中。"
      },
      {
        "label": "C",
        "text": "将表格转换成 JSON 格式，然后使用 JSON Loader 加载数据。"
      },
      {
        "label": "D",
        "text": "使用 OCR 技术识别表格中的文字，并将识别结果添加到文本中。"
      },
      {
        "label": "E",
        "text": "使用更强大的 Embedding 模型。"
      },
      {
        "label": "F",
        "text": "增加训练数据，让大模型更好地理解表格内容。"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E"
    ],
    "explanation": "C 方案最彻底，B+A 组合适用于快速改进，E 方案作为补充，D/F 不建议",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 13,
    "origin": "local-question-bank",
    "meta": "题库第 13 题",
    "category": "微调与评测",
    "difficulty": "高",
    "kind": "multiple",
    "question": "下列代码片段中，哪些涉及模型训练过程中的正则化或优化策略？",
    "options": [
      {
        "label": "A",
        "text": "weight_decay = 0.001"
      },
      {
        "label": "B",
        "text": ""
      },
      {
        "label": "C",
        "text": "optimizer = SGD(model.parameters(), lr=0.01, momentum=0.9)"
      },
      {
        "label": "D",
        "text": "scheduler = StepLR(optimizer, step_size=10, gamma=0.1)"
      },
      {
        "label": "E",
        "text": "model = nn.Dropout(p=0.2)"
      },
      {
        "label": "F",
        "text": "criterion = nn.CrossEntropyLoss()"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "B/F 为损失计算，A/E 属正则化，C/D 属优化策略",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 14,
    "origin": "local-question-bank",
    "meta": "题库第 14 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "通过 LlamaIndex 创建 RAG 应用，在修改默认 prompt 时，包含以下哪些步骤？",
    "options": [
      {
        "label": "A",
        "text": "定义新的 prompt 字符串，将 chunk 和 query 的位置空出来"
      },
      {
        "label": "B",
        "text": "使用新的 prompt 初始化一个 PromptTemplate 对象"
      },
      {
        "label": "C",
        "text": "对新的 prompt 进行保存，使得 LlamaIndex 中的源代码 prompt 也变成中文"
      },
      {
        "label": "D",
        "text": "用 index 的 update_prompts 方法将新的 prompt 同步上去"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "C 和 D 选项存在事实性错误",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 15,
    "origin": "local-question-bank",
    "meta": "题库第 15 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "有关输出格式要素的描述，以下哪项是正确的？",
    "options": [
      {
        "label": "A",
        "text": "输出格式不影响大模型的应答"
      },
      {
        "label": "B",
        "text": "不需要明确不期望输出的内容"
      },
      {
        "label": "C",
        "text": "可使用案例来提示大模型的输出"
      },
      {
        "label": "D",
        "text": "应明确指出枚举值的范围"
      },
      {
        "label": "E",
        "text": "明确提供要输出的内容类型"
      },
      {
        "label": "F",
        "text": "无需结合样例来明确输出格式"
      }
    ],
    "answer": [
      "C",
      "D",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 16,
    "origin": "local-question-bank",
    "meta": "题库第 16 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下哪些选项是把 DASHSCOPE_API_KEY 配置为环境变量的原因？",
    "options": [
      {
        "label": "A",
        "text": "防止 KEY 泄漏"
      },
      {
        "label": "B",
        "text": "配置为环境变量可以减少代码的行数。"
      },
      {
        "label": "C",
        "text": "环境变量会自动被 SDK 读取和使用。"
      },
      {
        "label": "D",
        "text": "环境变量可以加快程序的运行速度。"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "B 配置环境变量本身不会减少代码行数，而是通过 SDK 自动读取环境变量来简化认证流\n程，与代码行数无关；D 环境变量的读取属于系统级操作，对程序运行速度的影响可忽略不计，\n不会显著提升性能",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 17,
    "origin": "local-question-bank",
    "meta": "题库第 17 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在进行 RAGAS 评测时，使用通过自定义 API 封装的 langchain LLM 对象主要有哪些优\n点？",
    "options": [
      {
        "label": "A",
        "text": "可以在 API 中定义 langchain LLM 类中不支持指定的参数"
      },
      {
        "label": "B",
        "text": "由于 langchain 官方封装好的模型有限，因此通过自定义方法选择更多模型"
      },
      {
        "label": "C",
        "text": "可以打印出中间结果，帮助评测人员了解分数来源"
      },
      {
        "label": "D",
        "text": "无需输入 API Key 即可使用大模型"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "D 选项违反 API 调用基本原则，A/B/C 是自定义封装的核心价值",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 18,
    "origin": "local-question-bank",
    "meta": "题库第 18 题",
    "category": "企业落地",
    "difficulty": "高",
    "kind": "multiple",
    "question": "以下哪些代码片段可以用于检测用户输入中是否包含敏感词？",
    "options": [
      {
        "label": "A",
        "text": "python\ndef detect_sensitive_words(text, sensitive_words):\nfor word in text.split():\nif word in sensitive_words:\nreturn True\nreturn False"
      },
      {
        "label": "B",
        "text": "python\ndef detect_sensitive_words(text, sensitive_words):\nreturn any(word in text for word in sensitive_words)"
      },
      {
        "label": "C",
        "text": "python\ndef detect_sensitive_words(text, sensitive_words): # added error handling\ntry:\nreturn any(word in text.lower() for word in [w.lower() for w in sensitive_words])\nexcept AttributeError: # in case text is not a string\nreturn False"
      },
      {
        "label": "D",
        "text": "python\nimport nltk\ndef detect_sensitive_words(text, sensitive_words):\ntokens = nltk.word_tokenize(text)\nreturn any(token in sensitive_words for token in tokens)"
      },
      {
        "label": "E",
        "text": "python\ndef detect_sensitive_words(text, sensitive_words):\nreturn text in sensitive_words"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "E 排除，其余选项均能实现基本的敏感词检测功能，尽管各有局限性",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 19,
    "origin": "local-question-bank",
    "meta": "题库第 19 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些选项属于提示词要素中的样例（Sample）？",
    "options": [
      {
        "label": "A",
        "text": "请你扮演一位医生。"
      },
      {
        "label": "B",
        "text": "输入：汽车，输出：交通工具"
      },
      {
        "label": "C",
        "text": "用户输入：“我想了解一下人工智能。” 你的回复：“人工智能是……”"
      },
      {
        "label": "D",
        "text": "请用表格形式展示结果。"
      },
      {
        "label": "E",
        "text": "输入：苹果，输出：水果"
      },
      {
        "label": "F",
        "text": "请你总结这篇文章的中心思想 。"
      }
    ],
    "answer": [
      "B",
      "C",
      "E"
    ],
    "explanation": "样例是指在提示词中提供具体的输入输出示例，用于指导模型生成符合期望的格式或内\n容",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 20,
    "origin": "local-question-bank",
    "meta": "题库第 20 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "Assistant API 的 Assistant 类的各项功能中涵盖了以下哪些操作？",
    "options": [
      {
        "label": "A",
        "text": "列举"
      },
      {
        "label": "B",
        "text": "剪切"
      },
      {
        "label": "C",
        "text": "复制"
      },
      {
        "label": "D",
        "text": "删除"
      },
      {
        "label": "E",
        "text": "更新"
      },
      {
        "label": "F",
        "text": "创建"
      }
    ],
    "answer": [
      "A",
      "D",
      "E",
      "F"
    ],
    "explanation": "B/C 不属于原生功能，A/D/E/F 是标准 CRUD 操作",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 21,
    "origin": "local-question-bank",
    "meta": "题库第 21 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "multiple",
    "question": "APIAssistantAgent 示例代码 query 函数中，哪些步骤与大语言模型交互？\npython\ndef query(self, query:str):\n\"\"\"\nquery: string, the query string to the assistant, e.g. Who is the Jack Chou?\n\"\"\"\nmessage = dashscope.Messages.create(self.thread_id, content=query)\nmessage_run = dashscope.Runs.create(self.thread_id, assistant_id=self.assistant_id)\nrun_status = dashscope.Runs.wait(message_run.id, thread_id=self.thread_id)\nif run_status.required_action:\nself.forward_and_submit_outputs(run_status)\nrun_status = dashscope.Runs.wait(run_status.id, thread_id=self.thread_id)\nmsgs = dashscope.Messages.list(self.thread_id)\nanswer = json.loads(json.dumps(msgs, default=lambda o:\no.__dict__))[\"data\"][0][\"content\"][0][\"text\"][\"value\"]\nreturn answer",
    "options": [
      {
        "label": "A",
        "text": "调用 forward_and_submit_outputs 函数"
      },
      {
        "label": "B",
        "text": "调用 dashscope.Runs.wait 函数"
      },
      {
        "label": "C",
        "text": "创建 message 对象"
      },
      {
        "label": "D",
        "text": "调用 dashscope.Messages.list 函数"
      },
      {
        "label": "E",
        "text": "解析 msgs 获取最终答案"
      },
      {
        "label": "F",
        "text": "调用 dashscope.Runs.create 函数"
      }
    ],
    "answer": [
      "B",
      "C",
      "D",
      "F"
    ],
    "explanation": "A/E 属于后续处理，B/C/D/F 构成完整交互链",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 22,
    "origin": "local-question-bank",
    "meta": "题库第 22 题",
    "category": "基础原理",
    "difficulty": "高",
    "kind": "multiple",
    "question": "以下哪些 Python 库可以用于处理视频或图像？",
    "options": [
      {
        "label": "A",
        "text": "numpy"
      },
      {
        "label": "B",
        "text": "OpenCV"
      },
      {
        "label": "C",
        "text": "pandas"
      },
      {
        "label": "D",
        "text": "TensorFlow"
      },
      {
        "label": "E",
        "text": "requests"
      },
      {
        "label": "F",
        "text": "moviepy"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "F"
    ],
    "explanation": "A 作为基础支持库入选，B/D/F 是专业多媒体库，C/E 无关",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 23,
    "origin": "local-question-bank",
    "meta": "题库第 23 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "小明开发了一款基于通义千问的 AI 写作助手小程序，计划在微信小程序平台上线。目前\n小程序已经开发完成，但尚未提交任何合规备案申请。根据相关规定，小明应该如何操作？",
    "options": [
      {
        "label": "A",
        "text": "直接上线，后续再补充备案材料。"
      },
      {
        "label": "B",
        "text": "向应用商店提交应用，等待审核通过后再备案。"
      },
      {
        "label": "C",
        "text": "下架小程序，停止运营。"
      },
      {
        "label": "D",
        "text": "联系阿里云百炼大模型服务平台，咨询备案流程并按要求提交申请。"
      },
      {
        "label": "E",
        "text": "无需备案，直接上线即可。"
      },
      {
        "label": "F",
        "text": "先进行算法备案，获得备案号后再上线。"
      }
    ],
    "answer": [
      "D",
      "F"
    ],
    "explanation": "必须完成算法备案和平台合规流程",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 24,
    "origin": "local-question-bank",
    "meta": "题库第 24 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些选项属于提示词要素中的 “输出格式（Output Format）”？",
    "options": [
      {
        "label": "A",
        "text": "请你总结一下这篇文章的主要内容。"
      },
      {
        "label": "B",
        "text": "请用表格形式展示结果。"
      },
      {
        "label": "C",
        "text": "假设你是一个资深律师。"
      },
      {
        "label": "D",
        "text": "请使用 JSON 格式输出。"
      },
      {
        "label": "E",
        "text": "我希望你以第一人称的口吻写作。"
      },
      {
        "label": "F",
        "text": "结果需要包含姓名、年龄和地址。"
      }
    ],
    "answer": [
      "B",
      "D",
      "F"
    ],
    "explanation": "A/C/E 属于其他提示词要素，B/D/F 是标准的输出格式指令",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 25,
    "origin": "local-question-bank",
    "meta": "题库第 25 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "为了将 RAGAS 评测适配到中文问答场景，有哪些有效方法？",
    "options": [
      {
        "label": "A",
        "text": "使用中文能力较强的大模型"
      },
      {
        "label": "B",
        "text": "将 RAGAS 自带的 prompt 翻译为中文再传入"
      },
      {
        "label": "C",
        "text": "在 faithfulness 中修改 json.dumps 函数，使其返回中文而非 unicode 码"
      },
      {
        "label": "D",
        "text": "在 System prompt 中提醒大模型：你要适配到中文问答场景"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "C 选项属于技术误用，A/B/D 构成完整的中文适配方案",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 26,
    "origin": "local-question-bank",
    "meta": "题库第 26 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下关于 CosyVoice 的描述，哪些是正确的？",
    "options": [
      {
        "label": "A",
        "text": "CosyVoice 是一个文本转语音模型。"
      },
      {
        "label": "B",
        "text": "CosyVoice 可以直接生成视频。"
      },
      {
        "label": "C",
        "text": "CosyVoice 支持实时流式语音合成。"
      },
      {
        "label": "D",
        "text": "CosyVoice 可以用于语音识别。"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "CosyVoice 的核心能力是文本转语音（TTS）及流式合成",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 27,
    "origin": "local-question-bank",
    "meta": "题库第 27 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在 RAGAS 评测中，embedding 模型的作用有哪些?",
    "options": [
      {
        "label": "A",
        "text": "评估 answer 与 ground_truth 的相似度，从而计算 answer_correctness"
      },
      {
        "label": "B",
        "text": "评估每个 chunk 之间的相似度、从而剔除离群点"
      },
      {
        "label": "C",
        "text": "评估 context 与 answer 的相似度，从而计算 faithfulness"
      },
      {
        "label": "D",
        "text": "评估 answer 与 query 的相似度，从而计算 answer_relevancy"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "Embedding 模型直接参与 ACD 三个指标的计算，B 属于前置数据处理流程",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 28,
    "origin": "local-question-bank",
    "meta": "题库第 28 题",
    "category": "RAG",
    "difficulty": "高",
    "kind": "multiple",
    "question": "通过 LlamaIndex 创建 RAG 应用，关于下面这段代码作用的描述正确的有哪些？\npython\ndef get_documents(path):\ndocuments = SimpleDirectoryReader(path).load_data()\ndocument = Document(text=\"\\n\\n\".join([doc.text for doc in documents]))\nreplacements = {\n'，': ',',\n'！': '!',\n'？': '?'\n}\nfor src, dst in replacements.items():\ndocument.text = document.text.replace(src, dst)\nreturn document",
    "options": [
      {
        "label": "A",
        "text": "将所有 Document 对象合并为一个 Document 对象"
      },
      {
        "label": "B",
        "text": "对乱码内容进行数据清洗"
      },
      {
        "label": "C",
        "text": "将中文的标点符号预先转化为英文标点符号，使得切分时不会使得 chunk 长度过长"
      },
      {
        "label": "D",
        "text": "将指定文件夹中的文件加载为 document 对象"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "码仅替换特定标点符号，未涉及乱码检测或修复",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 29,
    "origin": "local-question-bank",
    "meta": "题库第 29 题",
    "category": "微调与评测",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在大语言模型微调的训练循环中，哪些步骤是必须包含的？",
    "options": [
      {
        "label": "A",
        "text": "梯度裁剪"
      },
      {
        "label": "B",
        "text": "模型保存"
      },
      {
        "label": "C",
        "text": "正向传播"
      },
      {
        "label": "D",
        "text": "反向传播"
      },
      {
        "label": "E",
        "text": "超参数调整"
      },
      {
        "label": "F",
        "text": "梯度更新"
      }
    ],
    "answer": [
      "C",
      "D",
      "F"
    ],
    "explanation": "ABE 属于增强或辅助操作，非训练循环最小必需步骤",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 30,
    "origin": "local-question-bank",
    "meta": "题库第 30 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "视频合规检测的关键步骤包括下列哪些选项？",
    "options": [
      {
        "label": "A",
        "text": "视频上传后的用户评论分析"
      },
      {
        "label": "B",
        "text": "视频预处理，例如视频分段和帧提取"
      },
      {
        "label": "C",
        "text": "音频合规检测"
      },
      {
        "label": "D",
        "text": "视频编码格式的选择"
      },
      {
        "label": "E",
        "text": "图片合规检测"
      },
      {
        "label": "F",
        "text": "文本合规检测（包括字幕和音频转录文本）"
      },
      {
        "label": "D",
        "text": "属于视频上传前的技术处理，与内容合规性无直接关联。"
      }
    ],
    "answer": [
      "B",
      "C",
      "E",
      "F"
    ],
    "explanation": "A. 通常属于用户生成内容审核范畴，而非视频本身的合规检测步骤。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 31,
    "origin": "local-question-bank",
    "meta": "题库第 31 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "下哪种做法不能 “保证关键数据的语义独立性与完整性”？",
    "options": [
      {
        "label": "A",
        "text": "对不同的数据类型（例如文本、表格、图片）采用不同的处理方式。"
      },
      {
        "label": "B",
        "text": "将标题下的所有文本合并成一个段落。"
      },
      {
        "label": "C",
        "text": "针对表格中每一行单元格的数据，扩写加上各级标题、表格头部的字段说明"
      },
      {
        "label": "D",
        "text": "确保每个语义单元都有清晰的边界和完整的上下文信息。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "独立性：数据单元（如文本段落、表格行、图片标题等）应保持自身明确的语义边界，\n不与其他内容混淆。完整性：数据单元应包含足够的上下文信息，确保其含义清晰且不被割裂。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 32,
    "origin": "local-question-bank",
    "meta": "题库第 32 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "下列哪项不是向量数据库的主要作用？",
    "options": [
      {
        "label": "A",
        "text": "检索向量数据"
      },
      {
        "label": "B",
        "text": "为向量数据构建索引"
      },
      {
        "label": "C",
        "text": "训练 Embedding 模型"
      },
      {
        "label": "D",
        "text": "存储向量数据"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "向量数据库用于管理已生成的向量数据，而非训练生成这些向量的模型",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 33,
    "origin": "local-question-bank",
    "meta": "题库第 33 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "句子窗口检索的优势在于：",
    "options": [
      {
        "label": "A",
        "text": "提高检索阶段的精确性同时，保证了生成阶段的信息完整性"
      },
      {
        "label": "B",
        "text": "对大模型的注意力机制进行了针对性改善"
      },
      {
        "label": "C",
        "text": "提高大模型生成的速度"
      },
      {
        "label": "D",
        "text": "可以降低对数据库存储空间要求"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "句子窗口检索的核心优势是通过精准检索（句子级）和上下文扩展（窗口级）平衡检索\n精度与生成质量，其他选项均不符合其设计目标。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 34,
    "origin": "local-question-bank",
    "meta": "题库第 34 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在模型训练循环中，哪段代码用于更新模型权重（梯度更新）？",
    "options": [
      {
        "label": "A",
        "text": "loss = criterion(outputs, labels)"
      },
      {
        "label": "B",
        "text": "optimizer.step()"
      },
      {
        "label": "C",
        "text": "model.train()"
      },
      {
        "label": "D",
        "text": "loss.backward()"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "前向计算（outputs = model(inputs)）→,计算损失（loss = criterion(...)）→\n反向传播（loss.backward()）→,梯度更新（optimizer.step()",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 35,
    "origin": "local-question-bank",
    "meta": "题库第 35 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "top_p (nucleus sampling) 参数的主要作用是什么？",
    "options": [
      {
        "label": "A",
        "text": "控制模型使用的 CPU 核心数量。"
      },
      {
        "label": "B",
        "text": "控制模型生成文本的长度。"
      },
      {
        "label": "C",
        "text": "控制模型输出的格式。"
      },
      {
        "label": "D",
        "text": "控制模型只考虑概率最高的几个词，例如这里设置 0.9，则模型只考虑累积概率前 90% 的词"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 36,
    "origin": "local-question-bank",
    "meta": "题库第 36 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种用法不能有效利用 system 角色提示词？",
    "options": [
      {
        "label": "A",
        "text": "限制模型的输出行为"
      },
      {
        "label": "B",
        "text": "设定对话的背景和目标"
      },
      {
        "label": "C",
        "text": "直接回答用户问题"
      },
      {
        "label": "D",
        "text": "提供特定领域的知识"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "System 角色的本质是间接规范对话，而非直接参与回答。其他选项均为 system prompt\n的合理用途。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 37,
    "origin": "local-question-bank",
    "meta": "题库第 37 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "根据 “Multi-Agent” 的思想，以下哪种方式更适合处理复杂的 RAG 优化任务？",
    "options": [
      {
        "label": "A",
        "text": "只使用 DashScopeParse 解析文档，其他优化步骤都手动完成。"
      },
      {
        "label": "B",
        "text": "根据任务特点，将复杂任务拆分成多个子任务，每个子任务使用不同的模型、prompt 或代码\n逻辑进行处理。"
      },
      {
        "label": "C",
        "text": "将所有任务步骤整合到一个大型 prompt 中，一次调用大模型完成所有处理。"
      },
      {
        "label": "D",
        "text": "仅使用通义千问 API 完成所有处理，不使用其他工具。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "Multi-Agent 的核心是任务分解与专业化协作，而其他选项或依赖单一工具，缺乏分工\n机制。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 38,
    "origin": "local-question-bank",
    "meta": "题库第 38 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种情况最适合在 “输出的内容安全合规检查” 中处理？",
    "options": [
      {
        "label": "A",
        "text": "用户上传的图片格式不符合要求。"
      },
      {
        "label": "B",
        "text": "机器人的回答包含公司内部代码片段。"
      },
      {
        "label": "C",
        "text": "用户输入的问题包含辱骂性词汇。"
      },
      {
        "label": "D",
        "text": "机器人无法理解用户的问题。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "唯一涉及 AI 输出内容的安全风险（内部代码泄露）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 39,
    "origin": "local-question-bank",
    "meta": "题库第 39 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "single",
    "question": "请问这段代码的主要作用是？\npython\nnode_parser = SentenceWindowNodeParser.from_defaults(\nwindow_size=3,\nwindow_metadata_key=\"window\",\noriginal_text_metadata_key=\"original_text\",\n)\nnodes = node_parser.get_nodes_from_documents([document])\nwindow_text_replace = MetadataReplacementPostProcessor(\ntarget_metadata_key=\"window\"\n)",
    "options": [
      {
        "label": "A",
        "text": "对召回的文本段进行 rerank 后，输入大模型进行回复"
      },
      {
        "label": "B",
        "text": "在句子窗口检索中，将扩展后的句子传入上下文并进行回复"
      },
      {
        "label": "C",
        "text": "在自动合并检索中，判断父节点是否有超过半数的子节点被召回"
      },
      {
        "label": "D",
        "text": "加载本地索引，对 query 进行回复"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "代码直接对应句子窗口检索的流程，扩展上下文优化生成，其他选项不符合代码功能",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 40,
    "origin": "local-question-bank",
    "meta": "题库第 40 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在下列哪项任务中，大模型可能不是最佳工具选择？",
    "options": [
      {
        "label": "A",
        "text": "分析用户反馈，识别产品改进建议的主题。"
      },
      {
        "label": "B",
        "text": "确定两种药物治疗效果是否有统计学上的显著差异。"
      },
      {
        "label": "C",
        "text": "自动为新闻文章分配合适的标签类别。"
      },
      {
        "label": "D",
        "text": "从大量日志数据中自动检测异常登录行为"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "确定统计学显著性需专业工具，大模型更适合语言相关任务。其他选项均可通过 LLM 实\n现（或辅助）。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 41,
    "origin": "local-question-bank",
    "meta": "题库第 41 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "single",
    "question": "检查以下代码，如果需要添加一个新的意图类别，例如 “入职流程”，需要修改哪一部分\n代码？\npython\n# 获取用户意图的核心算法\ndef get_purpose(document):\nprompt_template=\"【角色背景】\n你是一个专业的管理者，你将阅读一条用户的问题并进行用户意图分类\n【任务要求】\n我们需要将用户的意图分成如下几类：\n请假政策，福利待遇，绩效考核，工作职责，开发规范\n【输出要求】\n请以 json 格式输出，不要输出其他内容\n格式如{\"purpose\":\"请假政策\",\"query\":\"请假流程是怎样的，需要提前多久申请？\"}\n其中，purpose 是你识别出的意图，query 是用户输入的原始文本\n【用户输入】\n以下是用户输入，请审阅：\n\"\nquery = prompt_template + document",
    "options": [
      {
        "label": "A",
        "text": "只需要修改输入的用户 query 列表"
      },
      {
        "label": "B",
        "text": "需要修改输出格式要求。"
      },
      {
        "label": "C",
        "text": "需要修改 prompt_template 中的【任务要求】部分，以及可能需要更新 get_purpose 函数\n中的逻辑。"
      },
      {
        "label": "D",
        "text": "只需要修改 大模型 query 函数 Q_S_Line"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 42,
    "origin": "local-question-bank",
    "meta": "题库第 42 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在创建一个消息（Message）时，需要传递哪个参数来指定线程 ID？",
    "options": [
      {
        "label": "A",
        "text": "thread.id"
      },
      {
        "label": "B",
        "text": "message.id"
      },
      {
        "label": "C",
        "text": "content"
      },
      {
        "label": "D",
        "text": "assistant.id"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "线程 ID 是消息创建时的必填参数",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 43,
    "origin": "local-question-bank",
    "meta": "题库第 43 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在大模型对话的 API 中，assistant 角色的作用是什么？",
    "options": [
      {
        "label": "A",
        "text": "提供用户输入"
      },
      {
        "label": "B",
        "text": "监控对话的安全性"
      },
      {
        "label": "C",
        "text": "设定对话的背景信息"
      },
      {
        "label": "D",
        "text": "代表模型本身，返回生成的回复"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "assistant 角色明确用于标识模型生成的回复",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 44,
    "origin": "local-question-bank",
    "meta": "题库第 44 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "通过 LlamaIndex 创建 RAG 应用时，rerank 的作用是？",
    "options": [
      {
        "label": "A",
        "text": "替换 embedding model"
      },
      {
        "label": "B",
        "text": "设置召回文本段个数"
      },
      {
        "label": "C",
        "text": "根据用户的输入去向量数据库进行检索"
      },
      {
        "label": "D",
        "text": "对向量数据库的检索结果进行重新排序"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "通过 LlamaIndex 创建 RAG 应用时，rerank 的作用是对向量数据库的检索结果进行重\n新排序",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 45,
    "origin": "local-question-bank",
    "meta": "题库第 45 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在大语言模型微调的训练循环中，哪个步骤负责计算模型输出与真实标签之间的差异？",
    "options": [
      {
        "label": "A",
        "text": "梯度更新"
      },
      {
        "label": "B",
        "text": "参数初始化"
      },
      {
        "label": "C",
        "text": "反向传播"
      },
      {
        "label": "D",
        "text": "正向传播"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "模型输出与标签的差异（损失值）在正向传播中明确计算，其他步骤仅依赖该结果进行\n后续操作",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 46,
    "origin": "local-question-bank",
    "meta": "题库第 46 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你正在使用大模型逐条输出检测结果。以下哪种数据结构最适合存储和处理这些结果？",
    "options": [
      {
        "label": "A",
        "text": "列表（List）"
      },
      {
        "label": "B",
        "text": "集合（Set）"
      },
      {
        "label": "C",
        "text": "字符串"
      },
      {
        "label": "D",
        "text": "字典（Dictionary），键为检测项，值为检测结果和描述"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "字典以键值对形式完美匹配检测项与结果的关联需求",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 47,
    "origin": "local-question-bank",
    "meta": "题库第 47 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种文本切片方法最有可能保留完整的语义信息？",
    "options": [
      {
        "label": "A",
        "text": "按标点符号分割，例如句号、问号等。"
      },
      {
        "label": "B",
        "text": "按字符数分割，每 50 个字符为一个 chunk。"
      },
      {
        "label": "C",
        "text": "按 token 长度分割，每 100 个 token 为一个 chunk。"
      },
      {
        "label": "D",
        "text": "使用专门的语义分割模型将文本分割成语义完整的段落。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "D 通过算法或模型主动理解语义边界，是唯一能确保分割后文本保持语义完整性的方法",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 48,
    "origin": "local-question-bank",
    "meta": "题库第 48 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段能够正确处理 classify_intent 函数可能抛出的异常，并打印错误信\n息？",
    "options": [
      {
        "label": "A",
        "text": "python\nfor id, query in feedback_list:\ntry:\nintent = classify_intent(query)\nprint(f\"ID: {id}, Intent: {intent}\")\nfinally:\nprint(\"Finished processing query.\")"
      },
      {
        "label": "B",
        "text": "python\nfor id, query in feedback_list:\nintent = classify_intent(query)\nprint(f\"ID: {id}, Intent: {intent}\")\nexcept Exception as e:\nprint(f\"Error: {e}\")"
      },
      {
        "label": "C",
        "text": "python\nfor id, query in feedback_list:\ntry:\nintent = classify_intent(query)\nprint(f\"ID: {id}, Intent: {intent}\")\nexcept Exception as e:\nprint(f\"Error processing query {id}: {e}\")"
      },
      {
        "label": "D",
        "text": "python\nfor id, query in feedback_list:\nif classify_intent(query):\nintent = classify_intent(query)\nprint(f\"ID: {id}, Intent: {intent}\")\nelse:\nprint(\"Error processing query.\")"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "语法正确且能有效处理异常的选项",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 49,
    "origin": "local-question-bank",
    "meta": "题库第 49 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个向量数据库不适合用于存储和检索文本向量？",
    "options": [
      {
        "label": "A",
        "text": "Milvus"
      },
      {
        "label": "B",
        "text": "FAISS"
      },
      {
        "label": "C",
        "text": "MySQL"
      },
      {
        "label": "D",
        "text": "Pinecone"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "MySQL 不是为向量操作设计的，因此不适合存储和检索文本向量",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 50,
    "origin": "local-question-bank",
    "meta": "题库第 50 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你使用 Qwen-Max 生成了课程内容，现在需要将其转换为 Marp 格式的 Markdown。以下哪\n个 Qwen-Max 的提示词最有效",
    "options": [
      {
        "label": "A",
        "text": "把这些内容转换成 Markdown"
      },
      {
        "label": "B",
        "text": "用 Markdown 写个幻灯片"
      },
      {
        "label": "C",
        "text": "将以下内容转换为适合 Marp 幻灯片演示的 Markdown 格式，并包含标题、列表和代码块等\n元素。"
      },
      {
        "label": "D",
        "text": "“帮我转换成 PPT”"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "提示词最清晰、具体，能高效生成可直接用于 Marp 的 Markdown 文件",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 51,
    "origin": "local-question-bank",
    "meta": "题库第 51 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个提示词框架要素用于提供参考案例，帮助大模型理解预期输出？",
    "options": [
      {
        "label": "A",
        "text": "输入数据 (Input Parameters)"
      },
      {
        "label": "B",
        "text": "样例 (Sample)"
      },
      {
        "label": "C",
        "text": "任务目标 (Object)"
      },
      {
        "label": "D",
        "text": "角色 (Role)"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "样例的作用：直接提供“模板”或“示例”，减少模糊性",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 52,
    "origin": "local-question-bank",
    "meta": "题库第 52 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "假设你需要统计每种意图出现的次数，以下哪个代码片段实现了这个功能？",
    "options": [
      {
        "label": "A",
        "text": "python\nintent_counts = {}\nfor i in range(len(feedback_list)):\nintent = classify_intent(feedback_list[i][0])\nintent_counts[intent] += 1\nprint(intent_counts)"
      },
      {
        "label": "B",
        "text": "python\nintent_counts = {}\nfor id, query in feedback_list:\nintent = classify_intent(query)\nintent_counts[intent] = intent_counts.get(intent, 0) + 1\nprint(intent_counts)"
      },
      {
        "label": "C",
        "text": "python\nintent_counts = {}\nfor id, query in feedback_list:\nintent = classify_intent(id)\nif intent in intent_counts:\nintent_counts[intent] = 1\nelse:\nintent_counts[intent] = 0\nprint(intent_counts)"
      },
      {
        "label": "D",
        "text": "python\nintent_counts = []\nfor query in feedback_list:\nintent = classify_intent(query[1])\nintent_counts.append(intent)\nprint(intent_counts)"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 53,
    "origin": "local-question-bank",
    "meta": "题库第 53 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段能够正确遍历 feedback_list 并打印每个问题的意图？feedback_list\n的格式为 [(1, \"问题 1\"), (2, \"问题 2\"), ...]",
    "options": [
      {
        "label": "A",
        "text": "python\nfor query in feedback_list:\nintent = classify_intent(query)\nprint(f\"Intent: {intent}\")"
      },
      {
        "label": "B",
        "text": "python\nfor query in feedback_list:\nintent = classify_intent(query[1])\nprint(f\"Intent: {intent}\")"
      },
      {
        "label": "C",
        "text": "python\nfor item in feedback_list:\nid = item[0]\nintent = classify_intent(item[0])\nprint(f\"ID: {id}, Intent: {intent}\")"
      },
      {
        "label": "D",
        "text": "python\nfor i in range(len(feedback_list)):\nintent = classify_intent(feedback_list[i])\nprint(f\"Intent: {intent}\")"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "遍历列表并分类每个问题的实现",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 54,
    "origin": "local-question-bank",
    "meta": "题库第 54 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "如果一款大模型无法理解复杂图片中的信息，应该采取什么策略？",
    "options": [
      {
        "label": "A",
        "text": "手动提取图片信息。"
      },
      {
        "label": "B",
        "text": "使用其他开源 OCR 工具再次尝试识别。"
      },
      {
        "label": "C",
        "text": "放弃使用该图片。"
      },
      {
        "label": "D",
        "text": "使用语义空间 API 的视觉理解模型对图片进行更深层次的分析。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "视觉理解模型专门处理图片语义,API 方式可无缝增强大模型能力,不丢失图片中的有价\n值信息",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 55,
    "origin": "local-question-bank",
    "meta": "题库第 55 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "下列哪项不属于大语言模型微调可能带来的挑战？",
    "options": [
      {
        "label": "A",
        "text": "需要足够高质量的特定领域数据"
      },
      {
        "label": "B",
        "text": "微调过程可能引入偏见"
      },
      {
        "label": "C",
        "text": "模型大小和复杂度降低"
      },
      {
        "label": "D",
        "text": "过拟合特定任务，泛化能力下降"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "微调不会降低模型大小和复杂度，反而通常保持或增加复杂度",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 56,
    "origin": "local-question-bank",
    "meta": "题库第 56 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "大语言模型微调相比重头训练的主要优势是什么？",
    "options": [
      {
        "label": "A",
        "text": "训练时间更长"
      },
      {
        "label": "B",
        "text": "可以利用预训练学到的通用知识"
      },
      {
        "label": "C",
        "text": "需要更多计算资源"
      },
      {
        "label": "D",
        "text": "对特定任务的表现不如从头训练的模型"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "微调的核心优势，预训练模型已具备通用语言理解能力",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 57,
    "origin": "local-question-bank",
    "meta": "题库第 57 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAG 系统中，将文档拆分成多个分块（chunks）的主要目的是什么？",
    "options": [
      {
        "label": "A",
        "text": "适配大模型的输入限制，并提高检索的准确性和相关性。"
      },
      {
        "label": "B",
        "text": "减小存储空间，提高检索效率。"
      },
      {
        "label": "C",
        "text": "方便用户浏览，提升用户体验。"
      },
      {
        "label": "D",
        "text": "简化文档预处理流程，降低开发成本。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "这是分块的两个核心目的：1.适配模型有限的上下文窗口,2.使检索结果更精准（小分块\n能更精确匹配查询）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 58,
    "origin": "local-question-bank",
    "meta": "题库第 58 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "数据预处理中，将分类任务的标签转化为模型可理解的数字形式称为什么？",
    "options": [
      {
        "label": "A",
        "text": "文本标准化"
      },
      {
        "label": "B",
        "text": "词嵌入（Word Embedding）"
      },
      {
        "label": "C",
        "text": "特征缩放"
      },
      {
        "label": "D",
        "text": "标签编码（Label Encoding）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "将类别标签转换为数字，是分类任务的标准预处理步骤",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 59,
    "origin": "local-question-bank",
    "meta": "题库第 59 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "发现机器人输出的内容包含不安全信息，以下哪种做法不推荐？",
    "options": [
      {
        "label": "A",
        "text": "记录不安全信息，用于后续模型改进和安全策略优化。"
      },
      {
        "label": "B",
        "text": "直接将原始输出返回给用户。"
      },
      {
        "label": "C",
        "text": "过滤掉不安全信息，返回剩余安全内容。"
      },
      {
        "label": "D",
        "text": "向用户返回提示信息，告知其输出内容存在风险。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "直接返回不安全信息可能造成伦理/法律风险如传播有害内容",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 60,
    "origin": "local-question-bank",
    "meta": "题库第 60 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你需要使用 Qwen-Max 生成一个关于 “Python 基础” 的课程脚本。以下哪种请求方式最\n合适？",
    "options": [
      {
        "label": "A",
        "text": "向 Qwen-Max 发送一条包含 “Python 基础课程脚本” 的请求，并附加一些示例代码。"
      },
      {
        "label": "B",
        "text": "向 Qwen-Max 发送一条详细描述课程目标和内容的请求，例如：“请生成一个 Python 基础课\n程脚本，包含变量、数据类型、运算符、控制流等内容。”"
      },
      {
        "label": "C",
        "text": "向 Qwen-Max 发送多条分别包含 “Python 变量”、“Python 数据类型”、“Python 运算符” 等\n关键词的请求。"
      },
      {
        "label": "D",
        "text": "向 Qwen-Max 发送一条包含 “Python” 关键词的请求 。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "完整性+明确性+效率",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 61,
    "origin": "local-question-bank",
    "meta": "题库第 61 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个步骤最能体现 RAG 中的 “知识增强” 的思想？",
    "options": [
      {
        "label": "A",
        "text": "文段召回，从数据库中匹配合适的文段用于回答问题。"
      },
      {
        "label": "B",
        "text": "语义化分割，基于段落为主体进行语义化分割。"
      },
      {
        "label": "C",
        "text": "文档解析，将 PDF 转换为 Markdown。"
      },
      {
        "label": "D",
        "text": "表格单元格改写，kv 形式补充单元格信息，增强语义信息。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "查询 → 2. 知识检索 A → 3. 增强生成",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 62,
    "origin": "local-question-bank",
    "meta": "题库第 62 题",
    "category": "推理与部署",
    "difficulty": "中高",
    "kind": "single",
    "question": "以下代码片段中，temperature 参数设置为 0.6，其主要作用是什么？\nplaintext\n{\n\"do_sample\": true,\n\"temperature\": 0.6,\n\"top_p\": 0.9,\n}\n# other parameters\n...",
    "options": [
      {
        "label": "A",
        "text": "控制模型使用的 GPU 数量。"
      },
      {
        "label": "B",
        "text": "控制模型加载的权重数量。"
      },
      {
        "label": "C",
        "text": "控制模型生成文本的多样性。"
      },
      {
        "label": "D",
        "text": "控制模型生成文本的长度。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 63,
    "origin": "local-question-bank",
    "meta": "题库第 63 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在微调大语言模型的数据预处理流程中，哪一步骤旨在减少文本中的噪声，提高数据质量？",
    "options": [
      {
        "label": "A",
        "text": "序列填充"
      },
      {
        "label": "B",
        "text": "文本清洗"
      },
      {
        "label": "C",
        "text": "特征选择"
      },
      {
        "label": "D",
        "text": "数据增强"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "微调大语言模型的数据预处理流程中，旨在减少文本中的噪声、提高数据质量的步骤是\n文本清洗",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 64,
    "origin": "local-question-bank",
    "meta": "题库第 64 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下代码片段中，哪一个是用于计算模型预测结果（前向传播）的？",
    "options": [
      {
        "label": "A",
        "text": "optimizer.zero_grad()"
      },
      {
        "label": "B",
        "text": "outputs = model(inputs)"
      },
      {
        "label": "C",
        "text": "loss = criterion(outputs, labels)"
      },
      {
        "label": "D",
        "text": "optimizer.step()"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "B 是前向传播的核心代码，将输入数据 inputs 传递给模型 model，计算并返回预测结\n果 outputs",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 65,
    "origin": "local-question-bank",
    "meta": "题库第 65 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在使用 Qwen-Max 辅助内容生成的过程中，以下哪个操作是正确的？",
    "options": [
      {
        "label": "A",
        "text": "让 Qwen-Max 执行编程代码"
      },
      {
        "label": "B",
        "text": "利用 Qwen-Max 生成课程脚本"
      },
      {
        "label": "C",
        "text": "应用 Qwen-Max 进行视频剪辑任务"
      },
      {
        "label": "D",
        "text": "直接使用 Qwen-Max 进行图像设计"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "Qwen-Max 的核心能力是文本生成，而课程脚本属于其适用场景",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 66,
    "origin": "local-question-bank",
    "meta": "题库第 66 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在检测文档内容中是否存在营销性表达时，下列哪种方法可以更全面地识别问题？",
    "options": [
      {
        "label": "A",
        "text": "识别所有内容错误的部分"
      },
      {
        "label": "B",
        "text": "让大模型自动修改内容"
      },
      {
        "label": "C",
        "text": "逐条单独识别营销词汇"
      },
      {
        "label": "D",
        "text": "一次性生成所有类型的识别结果"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "利用大模型（如 Qwen-Max）的批量分析能力，可同时检测直接营销词汇、隐含诱导性语\n言、夸张表述等，覆盖更全面。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 67,
    "origin": "local-question-bank",
    "meta": "题库第 67 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪段代码设置了模型训练过程中的学习率？",
    "options": [
      {
        "label": "A",
        "text": "optimizer = torch.optim.Adam(model.parameters(), lr=learning_rate)"
      },
      {
        "label": "B",
        "text": "criterion = nn.CrossEntropyLoss()"
      },
      {
        "label": "C",
        "text": "scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=100, gamma=0.1)"
      },
      {
        "label": "D",
        "text": "learning_rate = 0.001"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "在优化器（如 Adam）中，lr=learning_rate 直接设置了初始学习率，是训练过程中学\n习率的基准值。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 68,
    "origin": "local-question-bank",
    "meta": "题库第 68 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方式不符合 RAG 优化的最佳实践？",
    "options": [
      {
        "label": "A",
        "text": "使用 DashScopeParse 解析文档，提取文本和图片信息。"
      },
      {
        "label": "B",
        "text": "根据图片内容的复杂程度，选择性地使用视觉模型进行深层次解析。"
      },
      {
        "label": "C",
        "text": "直接将原始 PDF 文档内容输入向量数据库，不进行任何预处理。"
      },
      {
        "label": "D",
        "text": "使用语义千问 API 润色目录层级，补全缺失信息。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "RAG 的核心是高质量检索，未经处理的原始文档会引入噪声，严重降低效果。其他选项\n均针对不同环节的优化，属于最佳实践。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 69,
    "origin": "local-question-bank",
    "meta": "题库第 69 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "实现早停法（early stopping）时，通常在哪种情况下停止训练？",
    "options": [
      {
        "label": "A",
        "text": "验证集损失连续 n 轮不再下降"
      },
      {
        "label": "B",
        "text": "验证集准确率达到 100%"
      },
      {
        "label": "C",
        "text": "训练集损失达到最小值"
      },
      {
        "label": "D",
        "text": "训练集准确率连续 n 轮上升"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "早停法的核心思想是防止模型过拟合，当验证集损失在连续多轮训练中不再下降时，说\n明模型性能不再提升，此时应停止训练。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 70,
    "origin": "local-question-bank",
    "meta": "题库第 70 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段展示了正确的用户（user）提问方式？",
    "options": [
      {
        "label": "A",
        "text": "python\nmessages = [\n{\"role\": \"user\", \"content\": \"你是一个诗歌生成器。\"},\n{\"role\": \"assistant\", \"content\": \"我想写一首关于秋天的诗。\"}\n]"
      },
      {
        "label": "B",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"你是一个诗歌生成器。\"},\n{\"role\": \"assistant\", \"content\": \"请告诉我你想写一首关于什么的诗。\"}\n]"
      },
      {
        "label": "C",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"你是一个诗歌生成器。\"},\n{\"role\": \"user\", \"content\": \"我想写一首关于秋天的诗。\"}\n]"
      },
      {
        "label": "D",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"你是一个诗歌生成器。\"},\n{\"role\": \"system\", \"content\": \"我想写一首关于秋天的诗。\"}\n]"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "system（可选）→ 设定 AI 身份，user → 用户真实提问，assistant → AI 回复",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 71,
    "origin": "local-question-bank",
    "meta": "题库第 71 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个场景最适合使用规则匹配的文本合规检测？",
    "options": [
      {
        "label": "A",
        "text": "理解用户提问的深层含义"
      },
      {
        "label": "B",
        "text": "判断用户评论是否包含特定品牌的广告信息"
      },
      {
        "label": "C",
        "text": "识别文章中蕴含的复杂情感"
      },
      {
        "label": "D",
        "text": "检测用户上传的文本是否包含明确的违禁词汇"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "规则匹配的优势场景是明确模式、固定表达的检测如违禁词、格式校验，需要语义理解\n的场景。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 72,
    "origin": "local-question-bank",
    "meta": "题库第 72 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "运行以下代码等待任务结束时，不属于终止状态的是哪一项？\npython\nfrom dashscope import Runs\nrun = Runs.wait(run_id, thread_id='thread_id')",
    "options": [
      {
        "label": "A",
        "text": "completed"
      },
      {
        "label": "B",
        "text": "failed"
      },
      {
        "label": "C",
        "text": "cancelled"
      },
      {
        "label": "D",
        "text": "in_progress"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "终止状态指任务不可再变更的最终状态（如完成/失败/取消），而 in_progress 是进行\n状态，不属于终止状态。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 73,
    "origin": "local-question-bank",
    "meta": "题库第 73 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个步骤不是 RAG 工作流程中 “建立索引” 阶段的一部分？",
    "options": [
      {
        "label": "A",
        "text": "将用户问题转换为向量表示"
      },
      {
        "label": "B",
        "text": "将长文本切成更小的片段"
      },
      {
        "label": "C",
        "text": "将文档解析为纯文本"
      },
      {
        "label": "D",
        "text": "将文本片段转换为向量表示"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "建立索引\"是离线预处理文档，而选项 A 是在线处理用户请求，属于后续流程",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 74,
    "origin": "local-question-bank",
    "meta": "题库第 74 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "为了将不同长度的文本序列调整为统一长度以便模型处理，通常会采取哪种措施？",
    "options": [
      {
        "label": "A",
        "text": "删除过长的句子"
      },
      {
        "label": "B",
        "text": "忽略长度差异"
      },
      {
        "label": "C",
        "text": "截断过短的句子"
      },
      {
        "label": "D",
        "text": "填充序列到固定长度（Padding）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "通过添加特定符号如[PAD]将短序列补长，或截断长序列后填充，确保所有输入长度一致",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 75,
    "origin": "local-question-bank",
    "meta": "题库第 75 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种分隔符最适合用于区分不同的对话轮次或历史记录？",
    "options": [
      {
        "label": "A",
        "text": "plaintext\n...\n=== 用户 ===\n你好\n=== 机器人 ===\n你好，有什么可以帮你？"
      },
      {
        "label": "B",
        "text": "plaintext\n<chat_history>\n用户：你好\n机器人：你好，有什么可以帮你？\n</chat_history>"
      },
      {
        "label": "C",
        "text": "plaintext\n##用户\n你好\n##机器人\n你好，有什么可以帮你？"
      },
      {
        "label": "D",
        "text": "plaintext\n<用户>>\n你好\n<机器人>>\n你好，有什么可以帮你？"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "机器友好--结构化解析无歧义，人工可读--清晰区分对话角色和内容，标准化符合\nXML/HTML 等通用数据格式规范。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 76,
    "origin": "local-question-bank",
    "meta": "题库第 76 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段最能体现大模型的优势？",
    "options": [
      {
        "label": "A",
        "text": "python\nfrom scipy.stats import pearsonr\nx = [1, 2, 3, 4, 5]\ny = [2.4, 6.8, 10]\ncorrelation = pearsonr(x, y)\nprint(correlation)"
      },
      {
        "label": "B",
        "text": "python\ntext = \"我非常喜欢这款产品！\"\nsentiment = analyze_sentiment(text) # 调用大模型接口\nprint(sentiment) # 输出：积极"
      },
      {
        "label": "C",
        "text": "python\ndata = [1, 2, 3, 4, 5]\nsum_of_data = sum(data)\nprint(sum_of_data)"
      },
      {
        "label": "D",
        "text": "python\nimport numpy as np\ndata = [1, 2, 3, 4, 5, 100]\nstd_dev = np.std(data)\nprint(std_dev)"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "大模型的优势在于理解自然语言和处理复杂语义，情感分析需要理解文本的隐含情绪，\n这正是大模型的强项。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 77,
    "origin": "local-question-bank",
    "meta": "题库第 77 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种情况最适合将文档拆分成更小的分块？",
    "options": [
      {
        "label": "A",
        "text": "文档格式简单，例如纯文本文件。"
      },
      {
        "label": "B",
        "text": "文档内容包含多个主题，信息量较大。"
      },
      {
        "label": "C",
        "text": "文档内容非常简短，总共只有几句话。"
      },
      {
        "label": "D",
        "text": "文档内容高度相关，主题单一 。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "分块的核心目的是提高信息检索的精准度。多主题文档拆分后，可确保每块聚焦单一主\n题，避免检索时返回无关内容",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 78,
    "origin": "local-question-bank",
    "meta": "题库第 78 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "使用模型检查点（checkpointing）保存模型时，一般会保存哪种情况下的模型？",
    "options": [
      {
        "label": "A",
        "text": "验证集性能最好的模型"
      },
      {
        "label": "B",
        "text": "训练结束时的模型"
      },
      {
        "label": "C",
        "text": "每次迭代后的模型"
      },
      {
        "label": "D",
        "text": "训练初期的模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "模型检查点的标准做法是保存验证集上表现最优的模型，可确保最终选择的是泛化能力\n最强的版本，而非过拟合的模型。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 79,
    "origin": "local-question-bank",
    "meta": "题库第 79 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAGAS 的这行代码中，data_samples 可能是什么格式？\npython\ndataset = Dataset.from_dict(data_samples)",
    "options": [
      {
        "label": "A",
        "text": "python\ndata_samples = {\n\"question\":\"sample_question\",\n\"answer\":\"sample_answer\",\n\"contexts\":\"sample_contexts\"\n}"
      },
      {
        "label": "B",
        "text": "python\ndata_samples = {\n\"question\":\"sample_question\",\n\"answer\":\"sample_answer\",\n\"contexts\":[\"sample_context1\",\"sample_context2\"],\n\"ground_truth\":[\"sample_ground_truth1\",\"sample_ground_truth2\"]\n}"
      },
      {
        "label": "C",
        "text": "python\ndata_samples = {\n\"question\":\"sample_question\",\n\"answer\":\"sample_answer\",\n\"contexts\":[\"sample_context1\",\"sample_context2\"]\n}"
      },
      {
        "label": "D",
        "text": "python\ndata_samples = DataFrame(\nquestion=\"sample_question\",\nanswer=\"sample_answer\",\ncontexts=\"sample_contexts\")"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "在 RAGAS（检索增强生成评估框架）中，data_samples 通常需要包含以下核心字段：\nquestion: 用户提问（字符串）answer: 模型生成的答案（字符串）contexts: 检索到的参考\n上下文（列表形式，因 RAG 可能返回多个相关文档片段）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 80,
    "origin": "local-question-bank",
    "meta": "题库第 80 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "如果想要自定义 langchain 的 LLM 对象，理论上只需要准备以下哪个要素？",
    "options": [
      {
        "label": "A",
        "text": "一个 API Key"
      },
      {
        "label": "B",
        "text": "一个 Model name"
      },
      {
        "label": "C",
        "text": "一个 JSON，直接加载即可"
      },
      {
        "label": "D",
        "text": "一个输入为字符串，输出为字符串的函数"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "在 LangChain 中自定义 LLM（大语言模型）对象时，最基础的要求是提供一个能完成文\n本输入→输出的核心函数",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 81,
    "origin": "local-question-bank",
    "meta": "题库第 81 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "single",
    "question": "如果想要发送 “你好，请介绍一下你自己” 给大模型，应该修改以下代码的哪一行？\npython\nimport os\nfrom openai import OpenAI\nclient = OpenAI(\napi_key=os.getenv(\"DASHSCOPE_API_KEY\"),\nbase_url=\"https://dashscope.aliyuncs.com/compatible-mode/v1\"\n)\ncompletion = client.chat.completions.create(\nmodel=\"qwen-max\",\nmessages=[{\"role\": \"user\", \"content\": \"你是谁？\"}]\n)\nprint(completion.choices[0].message.content)",
    "options": [
      {
        "label": "A",
        "text": "messages=[{\"role\": \"user\", \"content\": \"你是谁？\"}]"
      },
      {
        "label": "B",
        "text": "api_key=os.getenv(\"DASHSCOPE_API_KEY\")"
      },
      {
        "label": "C",
        "text": "base_url=\"https://dashscope.aliyuncs.com/compatible-mode/v1\""
      },
      {
        "label": "D",
        "text": "model=\"qwen-max\""
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "修改用户提问只需变更 messages 列表中 user 角色的 content 字段，其他配置无需改\n动",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 82,
    "origin": "local-question-bank",
    "meta": "题库第 82 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "LlamaIndex 在创建 RAG 应用时，第一步 SimpleDirectoryReader 是将知识文件解析为？",
    "options": [
      {
        "label": "A",
        "text": "Document 对象"
      },
      {
        "label": "B",
        "text": "元素为 Document 对象的列表"
      },
      {
        "label": "C",
        "text": "索引 index"
      },
      {
        "label": "D",
        "text": "包含所有文字信息的字符串"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "在 LlamaIndex 中，SimpleDirectoryReader 的作用是将知识文件（如 PDF、TXT 等）批\n量解析为多个 Document 对象组成的列表",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 83,
    "origin": "local-question-bank",
    "meta": "题库第 83 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段正确地使用了 system 角色来指示模型扮演一个友好的客服代表？",
    "options": [
      {
        "label": "A",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"你是一位友好的客服代表，随时准备帮助客户解决问题。\"}\n]"
      },
      {
        "label": "B",
        "text": "python\nmessages = [\n{\"role\": \"assistant\", \"content\": \"您好，请问有什么可以帮您的？\"}\n]"
      },
      {
        "label": "C",
        "text": "python\nmessages = [\n{\"role\": \"user\", \"content\": \"我想咨询一下退货流程。\"}\n]"
      },
      {
        "label": "D",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"用户想咨询退货流程。\"}\n]"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "system 角色用于设定模型的行为和身份",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 84,
    "origin": "local-question-bank",
    "meta": "题库第 84 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "single",
    "question": "以下代码片段中，StorageContext 的作用是什么？\npython\nstorage_context = StorageContext.from_defaults(persist_dir=PERSIST_DIR)\nindex = load_index_from_storage(storage_context)",
    "options": [
      {
        "label": "A",
        "text": "加载存储在内存中的索引。"
      },
      {
        "label": "B",
        "text": "创建新的索引。"
      },
      {
        "label": "C",
        "text": "执行查询操作。"
      },
      {
        "label": "D",
        "text": "提供加载持久化索引所需的上下文信息。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "StorageContext 的作用是提供加载持久化索引所需的上下文信息",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 85,
    "origin": "local-question-bank",
    "meta": "题库第 85 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段最适合将文本片段转换为向量表示？",
    "options": [
      {
        "label": "A",
        "text": "python\nfrom sentence_transformers import SentenceTransformer\nmodel = SentenceTransformer('all-mpnet-base-v2')\ndef embed_text(text):\nreturn model.encode(text)"
      },
      {
        "label": "B",
        "text": "python\ndef embed_text(text):\nreturn len(text)"
      },
      {
        "label": "C",
        "text": "python\nimport hashlib\ndef embed_text(text):\nreturn hashlib.sha256(text.encode()).hexdigest()"
      },
      {
        "label": "D",
        "text": "python\nimport numpy as np\ndef embed_text(text):\nreturn np.random.rand(100) # 随机生成一个 100 维向量"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "sentence-transformers 库专为文本嵌入设计，预训练模型（如 all-mpnet-base-v2）\n生成的向量能捕捉语义信息，适合检索、聚类等任务",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 86,
    "origin": "local-question-bank",
    "meta": "题库第 86 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个提示词示例最有效地利用了分隔符来区分不同的要素？",
    "options": [
      {
        "label": "A",
        "text": "plaintext\n...\n## 任务目标\n写一首关于春天的诗\n## 受众\n儿童\n## 输出格式\n四行诗"
      },
      {
        "label": "B",
        "text": "plaintext\n...\n任务目标是写一首关于春天的诗，受众是儿童，输出格式是四行诗。"
      },
      {
        "label": "C",
        "text": "plaintext\n...\n任务目标，写一首关于春天的诗，受众，儿童，输出格式，四行诗"
      },
      {
        "label": "D",
        "text": "plaintext\n...\n任务目标写一首关于春天的诗受众儿童输出格式四行诗"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 87,
    "origin": "local-question-bank",
    "meta": "题库第 87 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "如果让你从 faithfulness,context_recall,context_precision,answer_correctness 中\n选择一个最能代表 RAG 应用整体性能的指标，你会选哪个？",
    "options": [
      {
        "label": "A",
        "text": "context_precision"
      },
      {
        "label": "B",
        "text": "context_recall"
      },
      {
        "label": "C",
        "text": "answer_correctness"
      },
      {
        "label": "D",
        "text": "faithfulness"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "A/B/D 仅评估局部环节，而 C（answer_correctness） 是唯一端到端衡量 RAG 最终输出\n质量的指标。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 88,
    "origin": "local-question-bank",
    "meta": "题库第 88 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "single",
    "question": "以下代码片段实现了哪种文本合规检查方法？\npython\n...\nimport re\ndef check_text(text):\npattern = r\"假货|劣质|骗子\"\nif re.search(pattern, text):\nreturn \"包含敏感词\"\nelse:\nreturn \"文本安全\"\ntext = \"这个产品质量很好，不像其他假货\"\nresult = check_text(text)\nprint(result) # 输出：包含敏感词\n...",
    "options": [
      {
        "label": "A",
        "text": "语义分析"
      },
      {
        "label": "B",
        "text": "模式匹配"
      },
      {
        "label": "C",
        "text": "机器学习"
      },
      {
        "label": "D",
        "text": "词性匹配"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 89,
    "origin": "local-question-bank",
    "meta": "题库第 89 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "def set_default_model():\nEMBED_MODEL = DashScopeEmbedding(\nmodel_name=DashScopeTextEmbeddingsModels.TEXT_EMBEDDING_V2,\ntype_name=DashScopeTextEmbeddingType.TEXT_TYPE_DOCUMENT,\n)\nLLM_MODEL = DashScope(model_name=\"qwen-plus\")\nSettings.embed_model = EMBED_MODEL\nSettings.llm = LLM_MODEL\n...",
    "options": [
      {
        "label": "A",
        "text": "使得 llm 可以流式输出"
      },
      {
        "label": "B",
        "text": "使得 embedding 模型可以参与 llm 的生成过程中"
      },
      {
        "label": "C",
        "text": "使得有关 Llamaindex 的后续步骤中无需再次指定 llm 与 embed_model"
      },
      {
        "label": "D",
        "text": "定义了 EMBED_MODEL 与 LLM_MODEL"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 90,
    "origin": "local-question-bank",
    "meta": "题库第 90 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种参数组合会使得模型生成结果最具多样性？",
    "options": [
      {
        "label": "A",
        "text": "temperature = 0.1, top_p = 0.9"
      },
      {
        "label": "B",
        "text": "temperature = 0.1, top_p = 0.1"
      },
      {
        "label": "C",
        "text": "temperature = 0.9, top_p = 0.1"
      },
      {
        "label": "D",
        "text": "temperature = 0.9, top_p = 0.9"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 91,
    "origin": "local-question-bank",
    "meta": "题库第 91 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在文档审阅中，为什么不建议一次输出所有的结果？",
    "options": [
      {
        "label": "A",
        "text": "只需关注营销表达"
      },
      {
        "label": "B",
        "text": "大模型可能会漏掉一些错误"
      },
      {
        "label": "C",
        "text": "内容错误不需要处理"
      },
      {
        "label": "D",
        "text": "信息量过大，难以理解"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 92,
    "origin": "local-question-bank",
    "meta": "题库第 92 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个代码片段正确地展示了 system、user 和 assistant 三种角色的交互顺序？",
    "options": [
      {
        "label": "A",
        "text": "python\nmessages = [\n{\"role\": \"assistant\", \"content\": \"你好\"},\n{\"role\": \"user\", \"content\": \"我想订一张机票\"},\n{\"role\": \"system\", \"content\": \"你是一个订票助手\"}\n]"
      },
      {
        "label": "B",
        "text": "python\nmessages = [\n{\"role\": \"system\", \"content\": \"你是一个订票助手\"},\n{\"role\": \"user\", \"content\": \"我想订一张机票\"},\n{\"role\": \"assistant\", \"content\": \"你好，请问你想去哪里？\"}\n]"
      },
      {
        "label": "C",
        "text": "python\nmessages = [\n{\"role\": \"user\", \"content\": \"我想订一张机票\"},\n{\"role\": \"assistant\", \"content\": \"你好，请问你想去哪里？\"},\n{\"role\": \"system\", \"content\": \"你是一个订票助手\"}\n]"
      },
      {
        "label": "D",
        "text": "python\nmessages = [\n{\"role\": \"user\", \"content\": \"我想订一张机票\"},\n{\"role\": \"system\", \"content\": \"你是一个订票助手\"},\n{\"role\": \"assistant\", \"content\": \"你好，请问你想去哪里？\"}"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 93,
    "origin": "local-question-bank",
    "meta": "题库第 93 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个选项最适合用于请求大模型总结一篇文章的主要内容？",
    "options": [
      {
        "label": "A",
        "text": "用简洁的语言概括以下文章的核心观点：(文章内容)"
      },
      {
        "label": "B",
        "text": "文章的主要内容是什么？(文章内容)"
      },
      {
        "label": "C",
        "text": "重写这篇文章。"
      },
      {
        "label": "D",
        "text": "这篇文章写了什么？"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 94,
    "origin": "local-question-bank",
    "meta": "题库第 94 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在监控模型训练性能时，以下哪段代码可用于计算并打印准确率？",
    "options": [
      {
        "label": "A",
        "text": "loss.backward()"
      },
      {
        "label": "B",
        "text": "optimizer.step()"
      },
      {
        "label": "C",
        "text": "correct /= total; print(f'Accuracy: {100 * correct:.2f}%')"
      },
      {
        "label": "D",
        "text": "running_loss += loss.item() * inputs.size(0)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "直接计算并打印准确率的代码片段",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 95,
    "origin": "local-question-bank",
    "meta": "题库第 95 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAGAS 评分之后，你对其中一些指标有些疑问，你可以查看哪个字段来追溯大模型评分\n的原因？",
    "options": [
      {
        "label": "A",
        "text": "source"
      },
      {
        "label": "B",
        "text": "reason"
      },
      {
        "label": "C",
        "text": "json_object"
      },
      {
        "label": "D",
        "text": "source_node"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "直接通过 reason 字段查看评分依据，其他字段主要用于数据溯源或结构存储",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 96,
    "origin": "local-question-bank",
    "meta": "题库第 96 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "single",
    "question": "replacements 的作用是：\npython\n...\ndef get_documents(path):\ndocuments = SimpleDirectoryReader(path).load_data()\ndocument = Document(text=\"\\n\".join([doc.text for doc in documents]))\nreplacements = {\n',': ',',\n'.': '.',\n'!': '!',\n'?': '?'\n}\nfor src, dst in replacements.items():\ndocument.text = document.text.replace(src, dst)\n...\nreturn document",
    "options": [
      {
        "label": "A",
        "text": "使得文本更有层级"
      },
      {
        "label": "B",
        "text": "LlamaIndex 按照英文标点切分句子，这么做保证每个句子不会太大"
      },
      {
        "label": "C",
        "text": "提高大模型对标点符号的识别准确率"
      },
      {
        "label": "D",
        "text": "降低召回文本段的中文含量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 97,
    "origin": "local-question-bank",
    "meta": "题库第 97 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "single",
    "question": "APIAssistantAgent 示例代码 _forward_and_submit_outputs 函数的核心功能是什么？\npython\n...\ndef _forward_and_submit_outputs(self, run_status):\n\"\"\"get the function name, run and return the function output to the server\"\"\"\nfunc_obj = run_status.required_action.submit_tool_outputs.tool_calls[0].function\nfunc_name = func_obj.name\narguments = json.loads(func_obj.arguments)\ntool_outputs = [\n{\n\"tool_call_id\":\nrun_status.required_action.submit_tool_outputs.tool_calls[0].id,\n\"output\": json.dumps(self.funcs[func_name](**arguments))\n}\n]\nrun_status = dashscope.Runs.submit_id_outputs(run_status.id,\nthread_id=self.thread.id,\ntool_outputs=tool_outputs)\n...\nreturn",
    "options": [
      {
        "label": "A",
        "text": "执行 function call 并将结果提交给服务器"
      },
      {
        "label": "B",
        "text": "向 Assistant 提交用户 query"
      },
      {
        "label": "C",
        "text": "等待 Run 完成"
      },
      {
        "label": "D",
        "text": "获取 Assistant 的回复"
      },
      {
        "label": "E",
        "text": "创建新的 Assistant"
      },
      {
        "label": "F",
        "text": "创建新的 Thread"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 98,
    "origin": "local-question-bank",
    "meta": "题库第 98 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种做法不符合利用大模型提升开发效率的思路？",
    "options": [
      {
        "label": "A",
        "text": "对于所有类型的图片，都使用视觉模型进行深层次解析，以确保信息的完整性。"
      },
      {
        "label": "B",
        "text": "使用 DashScopeParse 解析文档，而不是自己编写复杂的解析逻辑。"
      },
      {
        "label": "C",
        "text": "将复杂的文档处理任务拆分成多个子任务，分别使用不同的模型或工具处理。"
      },
      {
        "label": "D",
        "text": "对于简单的文本替换操作，使用正则表达式而不是调用大模型 API。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 99,
    "origin": "local-question-bank",
    "meta": "题库第 99 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "要将索引持久化到磁盘，应使用以下哪个方法？",
    "options": [
      {
        "label": "A",
        "text": "index.store()"
      },
      {
        "label": "B",
        "text": "index.persist()"
      },
      {
        "label": "C",
        "text": "index.save()"
      },
      {
        "label": "D",
        "text": "index.storage_context.persist()"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 100,
    "origin": "local-question-bank",
    "meta": "题库第 100 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "已知 prompt_template 定义了让大模型生成摘要的具体要求，以下哪些措施可以提高摘\n要生成函数的生成质量？",
    "options": [
      {
        "label": "A",
        "text": "将 document 分成多个段落，分别生成摘要，最后合并。"
      },
      {
        "label": "B",
        "text": "在 prompt_template 中明确指出需要提取文章的主旨。"
      },
      {
        "label": "C",
        "text": "不使用 prompt_template，直接调用大模型。"
      },
      {
        "label": "D",
        "text": "在 prompt_template 中提供一些示例摘要。"
      },
      {
        "label": "E",
        "text": "在 prompt_template 中提供更详细的输出格式要求，例如指定摘要的长度、语气等。"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E"
    ],
    "explanation": "C 无提示模板会导致输出不可控，质量波动大，完全依赖模型的默认行为，难以满足特\n定需求。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 101,
    "origin": "local-question-bank",
    "meta": "题库第 101 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你正在开发一个机器学习领域的答疑机器人，辅助学生学习，但你对该领域专业知识掌握\n有限，以下哪些策略更有助于你改进提示词设计？",
    "options": [
      {
        "label": "A",
        "text": "邀请机器学习课程助教一起审核和改进提示词，要求其按照一定的结构来回答问题"
      },
      {
        "label": "B",
        "text": "要求大模型扮演「机器学习教授」，结合学生认知水平，重新写出更结构化的提示词"
      },
      {
        "label": "C",
        "text": "按照自己的理解要求大模型按照一定的结构来回答问题"
      },
      {
        "label": "D",
        "text": "保持提示词简单，避免引入错误的信息"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 102,
    "origin": "local-question-bank",
    "meta": "题库第 102 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "()关于多模态技术底层原理，正确的说法是？",
    "options": [
      {
        "label": "A",
        "text": "图像理解模型也需要先将视频或图像分词化再做处理"
      },
      {
        "label": "B",
        "text": "实现「方言语音合成」需要训练模型建立方言音素与标准发音的映射关系"
      },
      {
        "label": "C",
        "text": "视频合成所花费的时间与可用的算力呈负相关"
      },
      {
        "label": "D",
        "text": "文生图模型生成不同尺寸图像时，必须重新训练模型"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 103,
    "origin": "local-question-bank",
    "meta": "题库第 103 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "一家旅游公司计划推出一款沉浸式个性化 AI 导游产品，以下哪些功能设计可以有效提升\n产品的吸引力和实用性？",
    "options": [
      {
        "label": "A",
        "text": "使用大语言模型为游客实时生成个性化的景点介绍，结合游客的兴趣和历史游览记录。"
      },
      {
        "label": "B",
        "text": "开发一个路径规划系统，根据实时交通和天气情况为游客推荐最佳游览路线。"
      },
      {
        "label": "C",
        "text": "利用图像识别技术分析游客拍摄的照片，自动标注景点名称并提供相关背景信息。"
      },
      {
        "label": "D",
        "text": "提供一个语音讲解的随身 pad，确保所有游客听到的内容完全相同。"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 104,
    "origin": "local-question-bank",
    "meta": "题库第 104 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某金融智能风控系统在高峰期偶尔出现模型不可用的情况，以下哪些方案可以作为降级策\n略？",
    "options": [
      {
        "label": "A",
        "text": "增加 GPU 实例数量"
      },
      {
        "label": "B",
        "text": "切换至规则引擎兜底"
      },
      {
        "label": "C",
        "text": "使用备份模型继续服务"
      },
      {
        "label": "D",
        "text": "关闭部分非核心功能"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 105,
    "origin": "local-question-bank",
    "meta": "题库第 105 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "一家教育科技公司拟开发 AI 教学产品，以下哪些方案能体现 “个性化、智能化、普惠\n教育”？",
    "options": [
      {
        "label": "A",
        "text": "自适应学习平台根据学生水平动态调整题库"
      },
      {
        "label": "B",
        "text": "用 VR 实验室模拟替代昂贵的物理实验，降低教学成本"
      },
      {
        "label": "C",
        "text": "方言识别系统辅助少数民族学生练习普通话"
      },
      {
        "label": "D",
        "text": "选择题自动判卷，问答题错别字纠正"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 106,
    "origin": "local-question-bank",
    "meta": "题库第 106 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某跨境电商平台的客服系统需要处理多语言用户咨询，在进行文本合规检查时发现部分违\n规内容无法被检测出来。哪两个方案能提供多语言文本的合规检查效果？",
    "options": [
      {
        "label": "A",
        "text": "强制要求用户使用英语提问，其他语言咨询转入人工处理"
      },
      {
        "label": "B",
        "text": "建立多语言同义词库，覆盖常见违规表述的变体（如 “免税代购” 的谐音 / 缩写形式）"
      },
      {
        "label": "C",
        "text": "使用跨语言语义理解模型，识别违规意图而非依赖关键词匹配"
      },
      {
        "label": "D",
        "text": "将非英语内容翻译为英语后复用单语种审核规则"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "覆盖变体和语义理解结合能显著提升多语言合规检查效果",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 107,
    "origin": "local-question-bank",
    "meta": "题库第 107 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "当你在使用一款基于大模型构建的创意助手，要求它一次性产生 10 条宣传文案时，发现\n生成的文案千篇一律，缺乏多样性。为了在保证一定多样性的同时避免模型生成不符合主题的\n内容，可以优先考虑以下哪些改进措施？",
    "options": [
      {
        "label": "A",
        "text": "使用模糊的指令，让模型自由发挥。"
      },
      {
        "label": "B",
        "text": "检查提示词是否过于局限，尝试在提示词中明确指定多个角度方向（如情感、风格、视角等）\n来扩展其灵活性。"
      },
      {
        "label": "C",
        "text": "固定 top_p=0.1 以确保最大范围的词汇选择。"
      },
      {
        "label": "D",
        "text": "小幅调高 temperature 以保证生成内容的多样性。"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "B 提供结构化多样性引导，D 增加适当随机性，两者结合可优化生成效果",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 108,
    "origin": "local-question-bank",
    "meta": "题库第 108 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "用户多次反馈 “AI 回答中有捏造内容”，排查后发现是当知识库没有相关内容时，大模\n型直接虚构答案。为减少此情况，你可以怎么做？",
    "options": [
      {
        "label": "A",
        "text": "在百炼 RAG 应用中将回答范围设置为 “仅知识库范围”"
      },
      {
        "label": "B",
        "text": "调高 temperature 值"
      },
      {
        "label": "C",
        "text": "使用 ReRank 对检索结果再次排序"
      },
      {
        "label": "D",
        "text": "使用提示词，无匹配就明确回复 “无法回答”"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "A 适用于严格依赖知识库的场景，D 作为兜底策略，两者均可减少幻觉。C 可辅助提升\n检索质量，但非必需；B 完全错误",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 109,
    "origin": "local-question-bank",
    "meta": "题库第 109 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某电商公司需开发一个客服机器人处理 “退换货政策咨询” 和 “商品推荐” 任务，下\n列哪两种角色应该深度参与提示词设计？",
    "options": [
      {
        "label": "A",
        "text": "产品经理（定义用户场景和业务流程）"
      },
      {
        "label": "B",
        "text": "前端开发工程师（负责对话界面实现）"
      },
      {
        "label": "C",
        "text": "算法工程师（擅长模型调优和参数调整）"
      },
      {
        "label": "D",
        "text": "客服部门主管（熟悉用户高频问题和政策细节）"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "产品经理和客服主管是提示词设计的核心角色，分别从流程和内容层面保证机器人符合\n业务需求。\n其他角色（B C）更多是执行或技术支持，无需深度参与设计。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 110,
    "origin": "local-question-bank",
    "meta": "题库第 110 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "构建高质量的数学题微调数据集应包含哪些要素？",
    "options": [
      {
        "label": "A",
        "text": "包含详细分步推导"
      },
      {
        "label": "B",
        "text": "统一使用 LaTeX 公式或 Markdown 格式输出公式"
      },
      {
        "label": "C",
        "text": "大量的数学题解题数据"
      },
      {
        "label": "D",
        "text": "覆盖多种解题思路"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "C 是常见误区，但“数据质量 > 数据量",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 111,
    "origin": "local-question-bank",
    "meta": "题库第 111 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你需要大模型从客户邮件中提取结构化数据（如姓名、订单号、问题类型），以下哪两个\n选项有助于你达成这一目标？",
    "options": [
      {
        "label": "A",
        "text": "提供你期望的 JSON 结构示例"
      },
      {
        "label": "B",
        "text": "调低温度参数（Temperature）以降低随机性"
      },
      {
        "label": "C",
        "text": "在任务目标中明确 “输出 JSON 格式”"
      },
      {
        "label": "D",
        "text": "要求模型分两步操作，先总结邮件内容，再提取字段"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "字段复杂，可追加示例邮件+对应 JSON，增强模型理解。使用函数调用直接绑定 JSON\nSchema，进一步标准化输出",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 112,
    "origin": "local-question-bank",
    "meta": "题库第 112 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "multiple",
    "question": "关于 temperature 和 top_p 参数的作用，以下哪三个描述是正确的?",
    "options": [
      {
        "label": "A",
        "text": "较低的 top_p 可以提高生成内容的稳定性"
      },
      {
        "label": "B",
        "text": "较低的 temperature 可以增加生成内容的多样性"
      },
      {
        "label": "C",
        "text": "通常情况下，只需调整其中一个参数即可。"
      },
      {
        "label": "D",
        "text": "较高的 temperature 可以增加生成内容的多样性"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "B 错 低 temperature → 稳定性↑，多样性↓高 temperature → 稳定性↓，多样性↑",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 113,
    "origin": "local-question-bank",
    "meta": "题库第 113 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下哪些方案，有助于提升大模型应用的用户体验？",
    "options": [
      {
        "label": "A",
        "text": "等全部内容生成后一次性返回"
      },
      {
        "label": "B",
        "text": "展示任务处理进度"
      },
      {
        "label": "C",
        "text": "生成的内容流式输出"
      },
      {
        "label": "D",
        "text": "将任务分解为多个步骤，并且将分步执行过程展示给用户"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "提升用户体验的核心是 减少等待焦虑 和 增强交互透明性",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 114,
    "origin": "local-question-bank",
    "meta": "题库第 114 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "关于 Loss function & Cost function，下面描述正确的是？",
    "options": [
      {
        "label": "A",
        "text": "拟合任意复杂函数"
      },
      {
        "label": "B",
        "text": "用于度量当前所设置的参数是否合适"
      },
      {
        "label": "C",
        "text": "决定神经元是否被激活并传递信息"
      },
      {
        "label": "D",
        "text": "帮助寻找函数的参数最优解"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "B 和 D 准确描述了 Loss/Cost function 的核心作用（误差度量与参数优化）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 115,
    "origin": "local-question-bank",
    "meta": "题库第 115 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "下列哪些 AIGC 应用场景需要进行算法备案？",
    "options": [
      {
        "label": "A",
        "text": "基于 AIGC 的智能客服系统"
      },
      {
        "label": "B",
        "text": "使用机器学习算法进行数据分析的企业内部工具"
      },
      {
        "label": "C",
        "text": "基于大模型的 AI 写作工具"
      },
      {
        "label": "D",
        "text": "利用深度学习进行图像生成的绘画软件"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "无需备案：仅限企业内部使用，不向公众开放，不符合“向境内公众提供”的备案条件",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 116,
    "origin": "local-question-bank",
    "meta": "题库第 116 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在评测机制里，你发现自动化评分一直偏高，但实际用户反馈一般。以下哪三项有可能提\n高评测的可信度？",
    "options": [
      {
        "label": "A",
        "text": "基于现有的评测集，增加自动化评测的频次"
      },
      {
        "label": "B",
        "text": "在构建测试集时，增加业务专家的打分环节"
      },
      {
        "label": "C",
        "text": "根据线上用户问题类型的分布，修正测试样本集的问题分布"
      },
      {
        "label": "D",
        "text": "调整自动化评测工程的提示词及阈值，让其更接近真实用户判断标准"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 117,
    "origin": "local-question-bank",
    "meta": "题库第 117 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "选择 LoRA 权重时需考虑哪些因素？",
    "options": [
      {
        "label": "A",
        "text": "GPU 显存容量"
      },
      {
        "label": "B",
        "text": "训练数据量"
      },
      {
        "label": "C",
        "text": "任务复杂度"
      },
      {
        "label": "D",
        "text": "基础模型参数量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 118,
    "origin": "local-question-bank",
    "meta": "题库第 118 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你发现大量员工信息都存放在 PDF、Word 文档里，部分还包含表格和图片，RAG 无法正\n确提取关键信息。你可以怎么处理？",
    "options": [
      {
        "label": "A",
        "text": "手动复制粘贴所有文档内容"
      },
      {
        "label": "B",
        "text": "使用 OCR 技术识别并提取图片中的文字"
      },
      {
        "label": "C",
        "text": "强制用户只上传纯文本"
      },
      {
        "label": "D",
        "text": "使用 DashScopeParse 等工具，对 PDF/Word 进行结构化解析"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 119,
    "origin": "local-question-bank",
    "meta": "题库第 119 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "RAG 应用在检索时共召回了 10 条切片，其中 3 条高度相关，但 3 条内容都来自相邻段\n落，却被系统拆分成不同切片，从而导致回答时缺失连贯的上下文信息。哪些方案可进一步提\n升答案准确度？",
    "options": [
      {
        "label": "A",
        "text": "采用滑动窗口策略生成重叠的文本切片"
      },
      {
        "label": "B",
        "text": "使用按照语义的切片策略，切分出语义更完整的切片"
      },
      {
        "label": "C",
        "text": "提高 temperature 参数控制生成多样性"
      },
      {
        "label": "D",
        "text": "调整切片大小使其覆盖完整更大段落范围"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 120,
    "origin": "local-question-bank",
    "meta": "题库第 120 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你正在优化一个 RAG 系统，发现某些相似文本对的向量相似度较低，以下哪两种方法可\n以改善这种情况？",
    "options": [
      {
        "label": "A",
        "text": "更换效果更好的 embedding 模型"
      },
      {
        "label": "B",
        "text": "将索引保存到本地并在运行时加载"
      },
      {
        "label": "C",
        "text": "减少向量数据库的存储容量"
      },
      {
        "label": "D",
        "text": "通过对比学习让相关文本对的向量相似度更高"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 121,
    "origin": "local-question-bank",
    "meta": "题库第 121 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "你在开发的招聘答疑机器人，在回答 “产品经理的岗位职责有哪些” 时，输出的职责经\n常包含客户经理的工作职责。经排查发现，不同岗位的说明文档使用了相同的模板，文档切片\n时经常将 #客户经理# 岗位和 #产品经理# 岗位的职责主要是这样描述的。以下哪两种方法能\n有效解决这个问题？",
    "options": [
      {
        "label": "A",
        "text": "使用 ReRank 对检索结果再次排序"
      },
      {
        "label": "B",
        "text": "在处理文档时，对于文档中的二级标题，自动拼接文档名称，如 ## 岗位职责 会被拼接为 ##\n客户经理 - 岗位职责"
      },
      {
        "label": "C",
        "text": "在建立索引时，以文档名称建立标签，检索阶段使用标签 + 向量混合检索"
      },
      {
        "label": "D",
        "text": "调高大模型 temperature 参数，提高大模型匹配正确答案数据的概率"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "A 选项：通过文档名称建立标签，检索时结合标签（岗位名称）和向量混合检索，能精\n准限定检索内容，避免其他岗位内容混入，有效。B temperature 参数控制生成的随机性，调\n高它无法解决检索时内容混淆的根本问题，无效。C 给二级标题拼接文档名称（岗位名称），使\n段落带上明确岗位标识，检索时能准确区分，避免混淆，有效。D ReRank 仅对检索结果重新排\n序，不解决内容混淆的根源，仍会包含其他岗位段落，无效。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 122,
    "origin": "local-question-bank",
    "meta": "题库第 122 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "为了尽量减少大模型应用的幻觉，以下哪些措施是有效的？",
    "options": [
      {
        "label": "A",
        "text": "对生成内容进行后处理和验证"
      },
      {
        "label": "B",
        "text": "使用参数量小更适合本地部署的模型"
      },
      {
        "label": "C",
        "text": "引入知识库补充大模型缺少的行业知识"
      },
      {
        "label": "D",
        "text": "在提示词中要求禁止虚构内容，遇到无法回答的问题可以直接回复不知道"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 123,
    "origin": "local-question-bank",
    "meta": "题库第 123 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下哪两个参数的设置会影响训练时显存占用峰值的大小？",
    "options": [
      {
        "label": "A",
        "text": "批量大小（batch_size）"
      },
      {
        "label": "B",
        "text": "验证损失计算步数（evaluation_step）"
      },
      {
        "label": "C",
        "text": "训练集迭代次数（epoch）"
      },
      {
        "label": "D",
        "text": "LoRA 秩（lora_rank）"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 124,
    "origin": "local-question-bank",
    "meta": "题库第 124 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在多轮对话场景中，以下哪些方案，更有利于保障用户体验的同时，降低大模型使用成本？",
    "options": [
      {
        "label": "A",
        "text": "在多轮对话场景中使用支持长上下文缓存的大模型 API"
      },
      {
        "label": "B",
        "text": "每次对话仅保留最近 2 轮历史，避免携带过长的上下文"
      },
      {
        "label": "C",
        "text": "按照 100 的长度，对历史对话取截断，避免携带上下文过长"
      },
      {
        "label": "D",
        "text": "在多轮对话场景中，避免始终传入完整的历史对话，而是用最早的历史对话做总结处理后携\n带在对话中"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 125,
    "origin": "local-question-bank",
    "meta": "题库第 125 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你在构建一个 RAG 应用，以下哪些提示词模板是合理的？",
    "options": [
      {
        "label": "A",
        "text": "检索到的相关内容为，{检索到的文本段}\n用户的问题是，{用户问题}\n请结合以上信息，给出准确且简洁的回答。"
      },
      {
        "label": "B",
        "text": "以下是用户的问题，{用户问题}"
      },
      {
        "label": "C",
        "text": "以下是与问题相关的背景信息，{检索到的文本段}\n问题是，{用户问题}\n请基于背景信息，提供一个合理且完整的答案。"
      },
      {
        "label": "D",
        "text": "以下是检索到的内容，{检索到的文本段}"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 126,
    "origin": "local-question-bank",
    "meta": "题库第 126 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "把 API Key 配置到环境变量里有哪些优点？",
    "options": [
      {
        "label": "A",
        "text": "提高大模型的回复速度"
      },
      {
        "label": "B",
        "text": "提高大模型的回复准确率"
      },
      {
        "label": "C",
        "text": "降低泄漏风险"
      },
      {
        "label": "D",
        "text": "在其它代码中也可以直接加载环境变量，无需记住又长又复杂的 API Key"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 127,
    "origin": "local-question-bank",
    "meta": "题库第 127 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "对于 RAG 应用的理解，以下哪两项描述是正确的？",
    "options": [
      {
        "label": "A",
        "text": "RAG 中的 “R”（Retrieval，检索）通常依赖专门的检索模块，从外部知识库中提取与输入\n问题最相关的文本信息，为后续解答提供依据"
      },
      {
        "label": "B",
        "text": "在 RAG 框架中，大模型仅起信息汇总作用，即便其本身不熟悉某些领域的知识，也一定可以\n凭借总结能力准确回答问题"
      },
      {
        "label": "C",
        "text": "RAG 的 “G”（Generation，生成），指的是大模型在得到参考知识与输入问题后进行回答的\n过程"
      },
      {
        "label": "D",
        "text": "RAG 的 “A”（Augmented，增强），是通过提示词来实时训练模型，达到增强模型的效果"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 128,
    "origin": "local-question-bank",
    "meta": "题库第 128 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "你负责的短视频平台在接入多模态技术后出现故障。\n1：用户输入 “生成夏日海滩 vlog 背景” 时，系统返回静态图片而非视频\n2：视频自动剪辑功能无法识别冲浪板等特定物体\n3：添加的 AI 解说语音与动画动作不同步\n需要重点检查的技术环节是？",
    "options": [
      {
        "label": "A",
        "text": "视频编辑时是否设置了正确的时间轴"
      },
      {
        "label": "B",
        "text": "图像理解模型可能缺少对特定场景的训练数据"
      },
      {
        "label": "C",
        "text": "仅使用了文生图模型来生成完整视频"
      },
      {
        "label": "D",
        "text": "语音合成模型采样率不合适导致视频音画不同步"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 129,
    "origin": "local-question-bank",
    "meta": "题库第 129 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在决定模型微调前，你应该考虑以下哪些事情？",
    "options": [
      {
        "label": "A",
        "text": "训练数据量是否达到微调的最低标准"
      },
      {
        "label": "B",
        "text": "该任务是否更适合使用 RAG"
      },
      {
        "label": "C",
        "text": "提示词工程是否能达到预期效果"
      },
      {
        "label": "D",
        "text": "训练服务器资源的成本"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 130,
    "origin": "local-question-bank",
    "meta": "题库第 130 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某教育问答系统上线后，你通过监控日志发现模型有时会返回个人隐私信息，为防止此类\n敏感信息泄露，可以采取以下哪三项措施？",
    "options": [
      {
        "label": "A",
        "text": "过滤用户提问，避免诱导性问题"
      },
      {
        "label": "B",
        "text": "在问答系统流式返回内容时，实时检测并过滤敏感信息"
      },
      {
        "label": "C",
        "text": "增加知识库内容的多样性，减少隐私信息被召回的概率"
      },
      {
        "label": "D",
        "text": "对教育知识库的内容进行脱敏处理"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 131,
    "origin": "local-question-bank",
    "meta": "题库第 131 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "大模型如何判断什么时候应该停止输出？",
    "options": [
      {
        "label": "A",
        "text": "只会在输出长度达到阈值时停止"
      },
      {
        "label": "B",
        "text": "需要用户手动打断"
      },
      {
        "label": "C",
        "text": "在输出长度达到阈值，或输出特殊 Token（如，end of sentence，即句子结束标记）"
      },
      {
        "label": "D",
        "text": "当模型检测到生成内容与输入主题无关时自动停止"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 132,
    "origin": "local-question-bank",
    "meta": "题库第 132 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你正在基于某视觉理解大模型开发一个门店巡检系统（检查垃圾桶是否盖好、操作是否整\n洁、水池是否洗干净等），但发现用大模型同时识别判断场景、给出判断结果的效果总是不好，\n以下哪种改进方案能更低成本地解决这一问题？",
    "options": [
      {
        "label": "A",
        "text": "增加更多的监控摄像头，给大模型更多的输入信息"
      },
      {
        "label": "B",
        "text": "收集一批高质量的监控画面数据，面向巡检任务微调大模型"
      },
      {
        "label": "C",
        "text": "改进当前的数据输入，减少监控画面的分辨率，避免引入干扰信息"
      },
      {
        "label": "D",
        "text": "用物体分割小模型圈出识别区域，然后抠图输入给大模型检测状态"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 133,
    "origin": "local-question-bank",
    "meta": "题库第 133 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "某企业需要部署一个大模型，不定期自动地分析现有的产品文档，并产出改进建议，以下\n哪一种计费方式可以在满足业务需求的同时最大化降低运行成本？：",
    "options": [
      {
        "label": "A",
        "text": "通过按量付费方式创建 GPU 资源"
      },
      {
        "label": "B",
        "text": "使用抢占式实例（Spot Instance），同时设计好任务中断的自动恢复机制"
      },
      {
        "label": "C",
        "text": "购买显卡并搭建本地服务器"
      },
      {
        "label": "D",
        "text": "通过预付费（包年包月）方式创建 GPU 资源"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 134,
    "origin": "local-question-bank",
    "meta": "题库第 134 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "你需要在资源受限的环境下部署一个大模型，以下哪种方案有助于你减少对显存的需求？",
    "options": [
      {
        "label": "A",
        "text": "蒸馏小模型，训练一个更小参数量的模型"
      },
      {
        "label": "B",
        "text": "扩大允许的输入 Token 长度"
      },
      {
        "label": "C",
        "text": "微调现有模型，改善其效果"
      },
      {
        "label": "D",
        "text": "提高模型批量任务的数量"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 135,
    "origin": "local-question-bank",
    "meta": "题库第 135 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "使用 LoRA 微调时，训练损失波动剧烈，以下哪种策略有可能解决这一问题？",
    "options": [
      {
        "label": "A",
        "text": "继续训练，无须调整"
      },
      {
        "label": "B",
        "text": "把 batch_size 从 16 调到 4"
      },
      {
        "label": "C",
        "text": "将 lora_rank 从 8 提升到 32"
      },
      {
        "label": "D",
        "text": "将学习率降低至原来的 10 分之一"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 136,
    "origin": "local-question-bank",
    "meta": "题库第 136 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你准备为企业内部人事系统搭建一个多轮问答功能，现有历史对话“张三的办公楼在哪？”，\n在 A 轮 “他的主管是谁？”，你应该怎么设计检索步骤？",
    "options": [
      {
        "label": "A",
        "text": "对 “主管” 进行同义词扩展，包含 “领导”、“上级” 等，提高召回率"
      },
      {
        "label": "B",
        "text": "提高检索的相似度阈值，确保不包含无用信息"
      },
      {
        "label": "C",
        "text": "混合使用关键词检索与向量检索策略"
      },
      {
        "label": "D",
        "text": "结合对话历史改写 query，再进行检索"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 137,
    "origin": "local-question-bank",
    "meta": "题库第 137 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在 qwen2.5 - 1.5b 模型微调时，训练损失快速震荡甚至开始上升，说明模型当前处于？",
    "options": [
      {
        "label": "A",
        "text": "过拟合"
      },
      {
        "label": "B",
        "text": "训练成功"
      },
      {
        "label": "C",
        "text": "训练失败"
      },
      {
        "label": "D",
        "text": "欠拟合"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 138,
    "origin": "local-question-bank",
    "meta": "题库第 138 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你在需要构建公文智能处理系统，用户上传 PDF 文件，系统需自动识别文本内容并生成\n摘要。以下哪种架构设计比较合理？",
    "options": [
      {
        "label": "A",
        "text": "前端上传文件至 FC，FC 调用 OCR 服务提取文本并存入 OSS，再由百炼模型提供结果链接"
      },
      {
        "label": "B",
        "text": "前端直接调用百炼模型解析 PDF，模型将原始文件和分析结果存入 OSS，通过访问链接提供\n结果的访问"
      },
      {
        "label": "C",
        "text": "OSS 仅存储最终摘要文件，原始 PDF 通过 FC 直传至百炼模型服务进行全流程处理"
      },
      {
        "label": "D",
        "text": "前端上传 PDF 至 OSS，触发 FC 解析文本，FC 调用百炼模型生成摘要，结果存入 OSS 并前\n端下载"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 139,
    "origin": "local-question-bank",
    "meta": "题库第 139 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "某社交平台需自动屏蔽违规评论，要求同时处理文字、图片。以下哪种方案更合理？",
    "options": [
      {
        "label": "A",
        "text": "延迟显示所有 AI 生成内容等待人工审核"
      },
      {
        "label": "B",
        "text": "建立独立的关键词库分别过滤文本和图片"
      },
      {
        "label": "C",
        "text": "要求用户上传内容前手动选择内容分类标签"
      },
      {
        "label": "D",
        "text": "使用多模态模型拦截图文混合违规内容，如 qwen - v1 72b"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 140,
    "origin": "local-question-bank",
    "meta": "题库第 140 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某电商平台计划使用 RAG 模型构建智能客服系统，帮助用户查询商品信息。以下关于该\n系统的评测方法，哪一项是正确的？",
    "options": [
      {
        "label": "A",
        "text": "生成模块是系统的核心，应优先优化生成阶段的知识总结能力。"
      },
      {
        "label": "B",
        "text": "应重点评估检索模块的表现，因为商品信息的准确性和相关性直接影响最终生成的结果。"
      },
      {
        "label": "C",
        "text": "应对检索阶段和生成阶段分别进行评测，以便全面优化系统性能。"
      },
      {
        "label": "D",
        "text": "评测时只需关注最终回答的准确性，因为用户的满意度主要取决于答案是否正确。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "RAG 是检索 + 生成的配合，评测必须同时关注两步，才能真正优化系统就像考试既要练\n知识点，也要练答题技巧",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 141,
    "origin": "local-question-bank",
    "meta": "题库第 141 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "single",
    "question": "某公司推出了一款 “大小模型协同” 系统，使用小模型处理常规问答，大模型处理复杂\n推理或文档分析。系统还采用了多智能体架构，然而系统经常把一些简单 FAQ 也交给大模型处\n理，浪费了算力。为了解决该问题，以下哪种做法最有效？",
    "options": [
      {
        "label": "A",
        "text": "在 Planner Agent 中增加任务复杂度判断逻辑，优先调用小模型处理简单 FAQ"
      },
      {
        "label": "B",
        "text": "对小模型进行额外训练，提升其对更多类型问题的处理能力，从而减轻大模型负担"
      },
      {
        "label": "C",
        "text": "在工具函数描述中添加更多示例，让大模型能更准确区分不同请求的复杂度"
      },
      {
        "label": "D",
        "text": "为 Summary Agent 提供更多训练数据，确保最终回答更加全面"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 142,
    "origin": "local-question-bank",
    "meta": "题库第 142 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在构建微调数据集时，以下哪个方面的考量是错误的？",
    "options": [
      {
        "label": "A",
        "text": "数据集要根据微调效果持续迭代"
      },
      {
        "label": "B",
        "text": "要包括任务全场景"
      },
      {
        "label": "C",
        "text": "测试集内容要包含在训练集中"
      },
      {
        "label": "D",
        "text": "要确保数据集准确、内容相关"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 143,
    "origin": "local-question-bank",
    "meta": "题库第 143 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在一个电商客服 RAG 系统中，如果过度追求召回率，可能会导致哪些问题？",
    "options": [
      {
        "label": "A",
        "text": "检索结果数量不足，用户无法获得足够推荐。"
      },
      {
        "label": "B",
        "text": "检索结果过少，用户找不到相关商品。"
      },
      {
        "label": "C",
        "text": "检索条件过于严格，用户查询失败率增加。"
      },
      {
        "label": "D",
        "text": "检索结果包含大量无关商品信息，影响用户体验。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 144,
    "origin": "local-question-bank",
    "meta": "题库第 144 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "测试时发现，RAG 应用的答案中仍包含大量无用细节，导致阅读困难。哪种做法可以最直\n接地减少无关细节？",
    "options": [
      {
        "label": "A",
        "text": "在检索后用 ReRank 且设置更小的 Top N"
      },
      {
        "label": "B",
        "text": "把索引文件放进 Redis 数据库"
      },
      {
        "label": "C",
        "text": "增加大模型的 “max_tokens”"
      },
      {
        "label": "D",
        "text": "强制用户只提简单问题"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 145,
    "origin": "local-question-bank",
    "meta": "题库第 145 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某企业的文档（Markdown 格式）中，部门职责常落在多段文字里，检索时想精准定位，\n哪种切片策略最能减少 “职责信息” 被拆散的问题？",
    "options": [
      {
        "label": "A",
        "text": "Token 切片"
      },
      {
        "label": "B",
        "text": "随机分段"
      },
      {
        "label": "C",
        "text": "句子切片"
      },
      {
        "label": "D",
        "text": "Markdown 结构化切片"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 146,
    "origin": "local-question-bank",
    "meta": "题库第 146 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你希望用阿里云百炼平台的通义千问大模型生成商品描述，但要求不同用户看到的内容略\n有差异，应如何实现？",
    "options": [
      {
        "label": "A",
        "text": "启用 enable_search 参数"
      },
      {
        "label": "B",
        "text": "保持 temperature=0.9 且不固定 seed"
      },
      {
        "label": "C",
        "text": "设置 temperature=0.0"
      },
      {
        "label": "D",
        "text": "使用完全相同的提示词"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 147,
    "origin": "local-question-bank",
    "meta": "题库第 147 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某大模型客服系统被攻击者通过提示词注入获取知识库元数据，以下哪个措施能更有效防\n范这一问题？\n选项：",
    "options": [
      {
        "label": "A",
        "text": "改进提示词，确保模型在回答问题时避免回答列表形式的内容"
      },
      {
        "label": "B",
        "text": "改进提示词，让大模型避免回答这类问题"
      },
      {
        "label": "C",
        "text": "改进提示词，并且在输入阶段过滤无数据 “关键词"
      },
      {
        "label": "D",
        "text": "在知识库检索前严格限制应用的数据访问权限，避免泄露公开信息"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 148,
    "origin": "local-question-bank",
    "meta": "题库第 148 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "RAG 系统在回答时，返回了多位同名员工的信息，无法区分他们，最合理的改进方式是什\n么？",
    "options": [
      {
        "label": "A",
        "text": "在检索前自动补充标签，例如 “姓名：张伟（IT 部）”"
      },
      {
        "label": "B",
        "text": "简单将 “张伟” 替换成 “张伟唯一”"
      },
      {
        "label": "C",
        "text": "大幅提高大模型的温度"
      },
      {
        "label": "D",
        "text": "默认检索 100 条切片，手动让用户筛选"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 149,
    "origin": "local-question-bank",
    "meta": "题库第 149 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在用大模型解答这个题：“一口 10 米的井，蜗牛从井底向上爬，每个白天向上爬 3 米，\n每晚滑下 2 米。请问蜗牛需要多少天能爬出这口井？”。以下哪种提示方法可以提升大模型的\n解答准确率？",
    "options": [
      {
        "label": "A",
        "text": "要求大模型使用平均速度计算总天数"
      },
      {
        "label": "B",
        "text": "要求大模型在生成时解释逻辑推导过程"
      },
      {
        "label": "C",
        "text": "要求大模型直接输出最终结果"
      },
      {
        "label": "D",
        "text": "要求大模型面临陷阱时进行解答"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 150,
    "origin": "local-question-bank",
    "meta": "题库第 150 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你希望用户在向你的大模型应用提问 “我想预约医生” 时，能主动追问必要信息（如科\n室、时间），以下哪种提示词设计能更好地实现这一效果？",
    "options": [
      {
        "label": "A",
        "text": "你是一个细心的医疗客服。注意每次回复后必须追加一个问题，例如请问需要补充什么信息？"
      },
      {
        "label": "B",
        "text": "你是一个医疗客服。对于预约就诊类问题，如果用户未说明就诊科室、预约时间，应向用户\n追问，如果是其他咨询，则正常回答。"
      },
      {
        "label": "C",
        "text": "你是一个医疗客服。如果用户的请求不完整，请追问所有可能缺失的信息（如科室、时间、\n症状描述、保险类型等）。"
      },
      {
        "label": "D",
        "text": "你是一个医疗客服。如果用户的请求不足以完成预约，请主动追问。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 151,
    "origin": "local-question-bank",
    "meta": "题库第 151 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "用户对你开发的聊天机器人提了反馈，总是要等 10s 以上才能看到答案。你考虑是否要\n采取流式输出策略。以下想法正确的是：",
    "options": [
      {
        "label": "A",
        "text": "可以采取流式输出，但是我要在原有基础上调整一下 temperature 和 top_p 等参数"
      },
      {
        "label": "B",
        "text": "不能采取流式输出，将实时返回的结果立刻返回给前端界面是一件很难做到的事情"
      },
      {
        "label": "C",
        "text": "不能采取流式输出，我调了好久的 prompt 在流式输出时效果肯定会下降"
      },
      {
        "label": "D",
        "text": "可以采取流式输出，但是我要修改一下返回层面的代码，比如适配流式输出的数据格式，并\n且将 return 改为 yield"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 152,
    "origin": "local-question-bank",
    "meta": "题库第 152 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某团队想用 RAG 做 “分步骤查询”，先找出人员名单，再分别查询每人的部门信息，以\n下哪项功能最适合？",
    "options": [
      {
        "label": "A",
        "text": "ReRank（重排序）"
      },
      {
        "label": "B",
        "text": "MultiStepQueryEngine（多步查询）"
      },
      {
        "label": "C",
        "text": "SimpleDirectoryReader（读取本地文档）"
      },
      {
        "label": "D",
        "text": "HyDE（假想文档生成）"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 153,
    "origin": "local-question-bank",
    "meta": "题库第 153 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在进行 RAG 应用评测时，应该如何获取测试集中的正确答案（ground_truth）？",
    "options": [
      {
        "label": "A",
        "text": "由性能最强的大模型进行编写"
      },
      {
        "label": "B",
        "text": "由该领域的专家进行编写"
      },
      {
        "label": "C",
        "text": "由数据工程师进行编写"
      },
      {
        "label": "D",
        "text": "由算法工程师进行编写"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 154,
    "origin": "local-question-bank",
    "meta": "题库第 154 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "用户只输入了 “张伟 部门” 这样非常简短的关键词，导致最后给出的答案不够完整，\n在这种情况下，若想自动补全或扩充用户的查询意图，以下哪种策略最合适？",
    "options": [
      {
        "label": "A",
        "text": "增加 embedding 维度"
      },
      {
        "label": "B",
        "text": "多步查询（MultiStepQuery）"
      },
      {
        "label": "C",
        "text": "使用 HyDE 生成假想文档"
      },
      {
        "label": "D",
        "text": "问题改写（Question Rewriting）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 155,
    "origin": "local-question-bank",
    "meta": "题库第 155 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你正在尝试使用大模型 Qwen-72B 完成一个用户反馈分类任务，但效果不佳，以下选项中，\n你应首先考虑的策略是？",
    "options": [
      {
        "label": "A",
        "text": "换用 Qwen-14B 模型"
      },
      {
        "label": "B",
        "text": "微调大模型（Fine-tuning）"
      },
      {
        "label": "C",
        "text": "改进提示词（Prompt Engineering）"
      },
      {
        "label": "D",
        "text": "调整模型的温度参数（Temperature）"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 156,
    "origin": "local-question-bank",
    "meta": "题库第 156 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你准备了一批 txt 格式的公司制度文档，准备将其用于 RAG，若要让 RAG 后续能快速进\n行相似度检索，下列哪项是必需的？",
    "options": [
      {
        "label": "A",
        "text": "手动把 txt 文件改为 JSON 格式"
      },
      {
        "label": "B",
        "text": "对文本进行嵌入（embedding）并将向量存进向量数据库"
      },
      {
        "label": "C",
        "text": "先对这些 txt 文件进行加密存储"
      },
      {
        "label": "D",
        "text": "在检索时把 txt 文件原样拼给大模型"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 157,
    "origin": "local-question-bank",
    "meta": "题库第 157 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在开发过程中，你发现大模型调用某工具函数时常因输入参数格式错误而失败，最可能的\n原因是？",
    "options": [
      {
        "label": "A",
        "text": "大模型运行时受到系统资源限制（如内存或处理延迟）影响，导致在处理复杂输入文本时发\n生数据截断或错误，生成错误的参数格式。"
      },
      {
        "label": "B",
        "text": "用户输入中可能包含非标准符号或格式不规范的内容，误导大模型在调用参数时产生偏差。"
      },
      {
        "label": "C",
        "text": "工具函数发生了变化，造成数据传输时自动转换格式出现问题，从而影响参数的正确生成。"
      },
      {
        "label": "D",
        "text": "工具函数的参数描述信息不足，未明确规定输入参数的具体格式，导致大模型生成调用参数\n时出现偏差 。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 158,
    "origin": "local-question-bank",
    "meta": "题库第 158 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你是某公司 IT 部门主管，想使用大模型生成符合公司内部编码规范的 Java 代码模板，\n请问以下哪个提示词更合适？",
    "options": [
      {
        "label": "A",
        "text": "请帮我生成一份 java 代码，用于……"
      },
      {
        "label": "B",
        "text": "请帮我生成一份 java 代码，需求是：要求是：符合下列编码规范"
      },
      {
        "label": "C",
        "text": "请逐步分析需求，然后生成一份 java 代码，需求是："
      },
      {
        "label": "D",
        "text": "请参考开源社区流行的编码风格，生成一份 java 代码"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 159,
    "origin": "local-question-bank",
    "meta": "题库第 159 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "当我们发现使用的模型在大数计算时表现不佳，哪个措施提升最大？",
    "options": [
      {
        "label": "A",
        "text": "改进提示词"
      },
      {
        "label": "B",
        "text": "微调模型，让它学会在大数计算时使用计算器插件"
      },
      {
        "label": "C",
        "text": "提供大数计算样例"
      },
      {
        "label": "D",
        "text": "使用微调提高模型的逻辑推理能力"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 160,
    "origin": "local-question-bank",
    "meta": "题库第 160 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某公司更新了组织架构，但知识库还是旧文档，查询结果经常过时。为避免回答陈旧信息，\n最合适的方式是？",
    "options": [
      {
        "label": "A",
        "text": "定期同步最新文档并重建索引"
      },
      {
        "label": "B",
        "text": "调整 Node Parser 切片长度"
      },
      {
        "label": "C",
        "text": "对旧知识不做任何处理"
      },
      {
        "label": "D",
        "text": "增大模型温度让其自由生成"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 161,
    "origin": "local-question-bank",
    "meta": "题库第 161 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "某企业计划通过阿里云百炼平台构建一个大模型应用，用于处理对实时性要求不高的任务\n（如离线招生生成、批量内容摘要提取等）。为了在满足业务需求的同时降低运行成本，以下哪\n种措施可以最有效地优化成本？",
    "options": [
      {
        "label": "A",
        "text": "引入流式输出，降低模型推理成本"
      },
      {
        "label": "B",
        "text": "调用最新且参数大的模型（如 Qwen-max）通过更好的技术降低计算成本"
      },
      {
        "label": "C",
        "text": "使用批量推理服务，离线方式处理数据"
      },
      {
        "label": "D",
        "text": "调用支持上下文缓存（Context Cache）的模型减少重复请求的计算开销"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 162,
    "origin": "local-question-bank",
    "meta": "题库第 162 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在大模型调用外部 API 工具时，工具函数的描述（description）起到的关键作用是什么？",
    "options": [
      {
        "label": "A",
        "text": "帮助大模型理解何时以及如何调用该函数"
      },
      {
        "label": "B",
        "text": "减少 API 调用过程中的内存占用"
      },
      {
        "label": "C",
        "text": "加密 API 请求中的敏感数据"
      },
      {
        "label": "D",
        "text": "提高 API 调用的速度"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 163,
    "origin": "local-question-bank",
    "meta": "题库第 163 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "梯度下降算法中，如果学习率设置过大可能导致？",
    "options": [
      {
        "label": "A",
        "text": "在最优解附近震荡"
      },
      {
        "label": "B",
        "text": "需要更多迭代次数才能收敛"
      },
      {
        "label": "C",
        "text": "收敛速度过慢"
      },
      {
        "label": "D",
        "text": "参数更新幅度不足"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 164,
    "origin": "local-question-bank",
    "meta": "题库第 164 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你需要借助大模型为小学生写一篇关于 “保护环境” 的科普短文，但输出的内容过于学\n术化（频繁使用 “碳达峰”“生物降解” 等术语）。以下哪个提示词优化方向能最直接解决该\n问题？",
    "options": [
      {
        "label": "A",
        "text": "定义角色与受众：以 “小学科学老师” 身份，用比喻和故事向 “6 - 12 岁学生” 讲解"
      },
      {
        "label": "B",
        "text": "提供样例：附上一篇《如何节约用水》的短文（语言平实，包含互动问答）"
      },
      {
        "label": "C",
        "text": "补充任务目标：要求文章包含 “垃圾分类对社区的影响” 案例"
      },
      {
        "label": "D",
        "text": "扩展上下文：添加背景 “当前城市垃圾填埋占比超过 60%”"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 165,
    "origin": "local-question-bank",
    "meta": "题库第 165 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方式有助于在大模型多轮对话场景中，保障生成内容质量的同时，降低成本，并\n提升响应速度？",
    "options": [
      {
        "label": "A",
        "text": "使用 Batch API"
      },
      {
        "label": "B",
        "text": "并行调用大模型 API"
      },
      {
        "label": "C",
        "text": "使用支持上下文缓存的大模型 API"
      },
      {
        "label": "D",
        "text": "使用经过量化的模型"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 166,
    "origin": "local-question-bank",
    "meta": "题库第 166 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你使用阿里云百炼平台的通义千问 API 开发了聊天机器人，用户反馈：提问某地天气时\n模型总是无法回答。如何快速解决这个问题？",
    "options": [
      {
        "label": "A",
        "text": "提前设置话术，在面对类似问题时可以直接将话术返回给用户"
      },
      {
        "label": "B",
        "text": "通过复杂的工程手段，对用户的输入提取关键词，集成第三方搜索引擎，并将搜索结果返回\n给大模型"
      },
      {
        "label": "C",
        "text": "设置 enable_search（联网搜索）参数，为通义千问 API 引入联网能力"
      },
      {
        "label": "D",
        "text": "在聊天界面显眼位置标注限制，不建议用户输入类似问题"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 167,
    "origin": "local-question-bank",
    "meta": "题库第 167 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAG 的建立索引过程中，以下哪一点是将源知识文件分割成文本段的主要原因？",
    "options": [
      {
        "label": "A",
        "text": "让大模型输出更加多样"
      },
      {
        "label": "B",
        "text": "提高检索精度，更快速定位相关段落"
      },
      {
        "label": "C",
        "text": "减少数据存储空间"
      },
      {
        "label": "D",
        "text": "减少索引构建时间"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 168,
    "origin": "local-question-bank",
    "meta": "题库第 168 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你希望你所构建的大模型客服应用能保障合规性的同时，也要确保用户使用体验，以下哪\n个技术方案更可靠且不明显影响体验？",
    "options": [
      {
        "label": "A",
        "text": "在大模型生成答案后，使用正则表达式过滤器，检测并替换敏感关键词"
      },
      {
        "label": "B",
        "text": "结合内容安全服务，对大模型流式输出实施实时合规扫描，违规片段内容进行替换"
      },
      {
        "label": "C",
        "text": "基于关键词实时匹配触发拦截机制，高危内容直接终止响应并提示用户"
      },
      {
        "label": "D",
        "text": "部署混合模型架构：大模型生成回答后，立即调用专用小模型进行合规性重写"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "更可靠：结合内容安全服务（如专业的内容审核 API），利用 AI 进行实时语义分析，而\n非简单关键词匹配，能更准确检测和替换违规片段，保障合规性。不明显影响体验：流式输出\n与实时扫描结合，响应几乎无延迟，用户看到的是即时处理后的内容，替换仅针对违规片段，\n整体对话流畅自然。综合优势：相比其他选项，B 在技术成熟度、效率和用户体验上更平衡，\n适合大模型客服的高并发、实时交互场景。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 169,
    "origin": "local-question-bank",
    "meta": "题库第 169 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "某团队需要翻译一份文档，其中包含 30 条机构内部术语的英文缩写，为了确保翻译的高\n准确性，以下哪种方案能解决这一问题？",
    "options": [
      {
        "label": "A",
        "text": "在提示词中提供 30 条对应术语缩写与翻译示例"
      },
      {
        "label": "B",
        "text": "提供前 5 条翻译示例，要求模型类推处理剩余条目"
      },
      {
        "label": "C",
        "text": "直接让大模型翻译，大模型能够完成这类任务"
      },
      {
        "label": "D",
        "text": "使用支持联网搜索的大模型 API 完成此任务"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 170,
    "origin": "local-question-bank",
    "meta": "题库第 170 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "single",
    "question": "相比直接使用大模型的 API，使用百炼的 Assistant API 构建 Agent 的主要优势是什\n么？",
    "options": [
      {
        "label": "A",
        "text": "能够绕过一些 API 调用限制，使得开发出的 Agent 功能更强大"
      },
      {
        "label": "B",
        "text": "能够完全控制模型底层训练过程"
      },
      {
        "label": "C",
        "text": "自带了会话管理和联网搜索等工具，简化 Agent 开发工作"
      },
      {
        "label": "D",
        "text": "能够修改一些大模型 API 不直接提供的参数，使得开发 Agent 的过程更灵活"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 171,
    "origin": "local-question-bank",
    "meta": "题库第 171 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你在开发一个旅途规划系统，希望该系统能够帮助用户规划出行交通方式、具体景点行程、\n以及住宿安排，并且将总预算控制在指定范围内。以下哪种设计方案更为合理：",
    "options": [
      {
        "label": "A",
        "text": "设计一个多 Agent 系统，主 Agent 拆分任务 -> 子 Agent 独立执行 -> 基于模板汇总子\nAgent 执行结果"
      },
      {
        "label": "B",
        "text": "设计一个单 Agent 系统，依次调用对应服务 API，在代码中写好预算分配规则，最终基于模\n板汇总信息形成规划表格"
      },
      {
        "label": "C",
        "text": "设计一个多 Agent 系统，规划 Agent 规划拆分任务 -> 子 Agent 并行执行 -> 汇总 Agent\n校验冲突（如或酒店与交通预订时间冲突）"
      },
      {
        "label": "D",
        "text": "基于工作流，按照常用顺序（交通 -> 景点 -> 住宿），依次调用对应服务 API-> 基于模板\n汇总子 Agent 执行结果"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "旅途规划要同时处理交通、景点、住宿，多 Agent 系统能拆分任务并行执行提高效率，\n而 C 里汇总 Agent 还能校验冲突（像酒店和交通时间冲突这类实际问题），单 Agent 或没冲\n突校验的多 Agent（A 等）搞不定复杂约束 。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 172,
    "origin": "local-question-bank",
    "meta": "题库第 172 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "某大学为学生提供一款问答机器人，能回答课程安排和考试时间，学校想新增自助预定自\n习室功能，需要查询并预定教室资源。要使这个功能能与现有问答无缝集成，合适的做法是什\n么？",
    "options": [
      {
        "label": "A",
        "text": "在模型系统消息中提供大量备用的数据"
      },
      {
        "label": "B",
        "text": "使用一个专门的 Agent 调用内部预定 API"
      },
      {
        "label": "C",
        "text": "仅通过提示让模型推测当前可用教室"
      },
      {
        "label": "D",
        "text": "在 Prompt 中写死可预约教室列表"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 173,
    "origin": "local-question-bank",
    "meta": "题库第 173 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你开发了一个专用于医疗场景问答的 RAG 应用，许多用户都反馈说关于疾病症的回答总\n是得不到正确答案，你应该首先检查哪一环节？",
    "options": [
      {
        "label": "A",
        "text": "检查检索环节的 embedding 模型是否能分辨相似的文本段"
      },
      {
        "label": "B",
        "text": "检查训练集的内容是否存在于知识集中"
      },
      {
        "label": "C",
        "text": "检查计算资源是否充足"
      },
      {
        "label": "D",
        "text": "检查大模型是否能根据知识内容对问题进行正确解答"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 174,
    "origin": "local-question-bank",
    "meta": "题库第 174 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "在开发一个需要调用大模型 API 的应用时，为了保护敏感信息不被泄露，以下哪种方式\n是处理 API Key 的安全做法？",
    "options": [
      {
        "label": "A",
        "text": "在代码中写入 API Key"
      },
      {
        "label": "B",
        "text": "将 API Key 存储到环境变量中"
      },
      {
        "label": "C",
        "text": "在代码注释中记录 API Key"
      },
      {
        "label": "D",
        "text": "将 API Key 保存在公开的配置文件中"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 175,
    "origin": "local-question-bank",
    "meta": "题库第 175 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某律所希望开发一个基于 RAG 的合同审阅系统，已通过 POC（Proof of Concept，是针\n对客户具体应用的验证性测试）验证了系统对于一些常见问题的准确性和效率。下一步应该优\n先做什么？",
    "options": [
      {
        "label": "A",
        "text": "降低相似度阈值，增加召回文本段个数"
      },
      {
        "label": "B",
        "text": "对前端界面进行优化"
      },
      {
        "label": "C",
        "text": "针对 POC 测试中的问题进行反复优化"
      },
      {
        "label": "D",
        "text": "请法律专家参与构建评测集"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 176,
    "origin": "local-question-bank",
    "meta": "题库第 176 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAG 应用中，为什么需要将文本转化为向量表示？",
    "options": [
      {
        "label": "A",
        "text": "提高向量在前端界面的显示效果"
      },
      {
        "label": "B",
        "text": "减少存储空间"
      },
      {
        "label": "C",
        "text": "方便人工阅读"
      },
      {
        "label": "D",
        "text": "便于计算语义相似度"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 177,
    "origin": "local-question-bank",
    "meta": "题库第 177 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "single",
    "question": "你在阿里云百炼上搭建了一个智能应用，为用户提供美食推荐服务，你希望智能体记住用\n户的喜好、避免推荐之前用户提及过的忌口食物。以下哪个方案能以低成本满足这一诉求？",
    "options": [
      {
        "label": "A",
        "text": "构建独立的历史对话知识库，通过 RAG 在每次请求时检索用户全部聊天记录并持续维护知识\n库更新与索引优化"
      },
      {
        "label": "B",
        "text": "在应用侧硬编码用户提供忌口信息"
      },
      {
        "label": "C",
        "text": "构建基于向量数据库的实时对话语义检索系统，检索常见忌口信息"
      },
      {
        "label": "D",
        "text": "使用长期记忆功能，让智能体不断积累用户偏好信息"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 178,
    "origin": "local-question-bank",
    "meta": "题库第 178 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你想通过语音命令操作网页，例如，用户说 “我想煮 2 杯咖啡”，系统转译语音后，根\n据用户位置和互动意图确定位置并点击 “下单” 按钮。由于 UI 复杂，哪项技术最适合精准\n锚点点击目标按钮？",
    "options": [
      {
        "label": "A",
        "text": "引入安全审核机制，对所有操作进行预先校验，确保操作前先确定 UI 元素的合法性。"
      },
      {
        "label": "B",
        "text": "标注页面上的可交互元素，然后结合视觉理解大模型识别并构建应该做出的点击动作。"
      },
      {
        "label": "C",
        "text": "利用 RAG（检索增强生成）技术，动态检索界面说明文档来辅助识别目标按钮。"
      },
      {
        "label": "D",
        "text": "采用提示词工程技术，通过优化语言描述指导模型从文本中推断出应操作的 UI 元素。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 179,
    "origin": "local-question-bank",
    "meta": "题库第 179 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "为什么我们要在微调中使用早停法？",
    "options": [
      {
        "label": "A",
        "text": "因为模型微调容易出现过拟合现象"
      },
      {
        "label": "B",
        "text": "因为 eval_step 设计太大会导致过拟合"
      },
      {
        "label": "C",
        "text": "微调学习率太小导致模型参数更新太慢"
      },
      {
        "label": "D",
        "text": "微调轮次过少可能导致模型欠拟合"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 180,
    "origin": "local-question-bank",
    "meta": "题库第 180 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你在开发 RAG 应用时，发现召回的文本段包含了回答所需的必要信息，但是回答效果很\n差，你可以怎么做？",
    "options": [
      {
        "label": "A",
        "text": "更换向量数据库的选型"
      },
      {
        "label": "B",
        "text": "更换性能更好的大模型"
      },
      {
        "label": "C",
        "text": "更换性能更好的 embedding 模型"
      },
      {
        "label": "D",
        "text": "尝试使用 LlamaIndex 外的其它 RAG 开发框架"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 181,
    "origin": "local-question-bank",
    "meta": "题库第 181 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在优化一个多语言翻译系统，发现文学翻译经常 “失去原文意境”，而技术文档翻译经\n常用词生硬、难以理解。现有提示词已包含 “保持专业性” 和 “语言流畅” 要求，并添加\n了示例 下一步最应优先尝试的策略是？",
    "options": [
      {
        "label": "A",
        "text": "提高温度参数（Temperature=1.0）增强灵活性"
      },
      {
        "label": "B",
        "text": "要求模型分两次翻译：先直译再人工润色"
      },
      {
        "label": "C",
        "text": "在现有模板中增加更多诗歌和手册的对照示例"
      },
      {
        "label": "D",
        "text": "为文学和技术翻译分别设计专用提示词模板"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 182,
    "origin": "local-question-bank",
    "meta": "题库第 182 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "为缩短响应时延，你想在索引前减少切片数量，每个切片包含 2 - 3 页内容。结果发现，\n回答容易混进无关信息。导致无关信息的根本原因是什么？",
    "options": [
      {
        "label": "A",
        "text": "文档内没有标题"
      },
      {
        "label": "B",
        "text": "切片过大，且主题混杂"
      },
      {
        "label": "C",
        "text": "切片过短，信息量不足"
      },
      {
        "label": "D",
        "text": "大模型出现故障"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 183,
    "origin": "local-question-bank",
    "meta": "题库第 183 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "开发医疗问答系统时发现模型频繁产生 “幻觉”，应优先采取哪种优化组合？",
    "options": [
      {
        "label": "A",
        "text": "降低 LoRA 秩值 + 增大学习率"
      },
      {
        "label": "B",
        "text": "增加训练 epoch + 提高相似度阈值"
      },
      {
        "label": "C",
        "text": "RAG 增强知识库 + LoRA 微调领域数据"
      },
      {
        "label": "D",
        "text": "更换主参微调 + 减少 batch_size"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 184,
    "origin": "local-question-bank",
    "meta": "题库第 184 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你开发了一个 RAG 应用，发现用户经常连续提问（多轮对话），但是当前应用还不支持多\n轮对话，你应该怎么改造检索步骤来进行适配？\n选项：",
    "options": [
      {
        "label": "A",
        "text": "检索时，先用大模型对历史对话以及用户输入进行总结，生成一个新的 query，然后用新\nquery 输入向量数据库进行检索；"
      },
      {
        "label": "B",
        "text": "检索时，由大模型判断哪些文本段是相关的；"
      },
      {
        "label": "C",
        "text": "检索时将历史对话信息输入向量数据库进行检索；"
      },
      {
        "label": "D",
        "text": "检索时，将用户的问题输入向量数据库进行检索；"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 185,
    "origin": "local-question-bank",
    "meta": "题库第 185 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在 qwen2.5 - 1.5b 微调训练时，训练损失、验证损失都收敛到较低水平，不再明显波动\n变化，你应该？",
    "options": [
      {
        "label": "A",
        "text": "模型开始过拟合，应终止训练"
      },
      {
        "label": "B",
        "text": "模型处于欠拟合状态，需要继续训练"
      },
      {
        "label": "C",
        "text": "训练失败，重新调整训练策略"
      },
      {
        "label": "D",
        "text": "训练成功，停止训练并进一步评估其效果"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "训练损失和验证损失均收敛到较低水平是模型训练成功的标志",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 186,
    "origin": "local-question-bank",
    "meta": "题库第 186 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在一次评审会上，大家针对同一条问答的准确性产生分歧，工程师认为回答和问题语义相\n似度高，业务负责人则认为回答中有错误细节。该争议主要反映了什么？",
    "options": [
      {
        "label": "A",
        "text": "词法分析不完善"
      },
      {
        "label": "B",
        "text": "纯粹的向量相似度不足以衡量业务正确性"
      },
      {
        "label": "C",
        "text": "检索速度过慢"
      },
      {
        "label": "D",
        "text": "大模型对中文支持度不足"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 187,
    "origin": "local-question-bank",
    "meta": "题库第 187 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在 qwen2.5 - 1.5b 模型训练时，当训练损失持续下降但验证损失开始上升时，说明模型\n处于什么状态？",
    "options": [
      {
        "label": "A",
        "text": "欠拟合"
      },
      {
        "label": "B",
        "text": "过拟合"
      },
      {
        "label": "C",
        "text": "训练失败"
      },
      {
        "label": "D",
        "text": "训练成功"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 188,
    "origin": "local-question-bank",
    "meta": "题库第 188 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "LoRA 微调对数据量要求的说法错误的是？",
    "options": [
      {
        "label": "A",
        "text": "微调数据量较小时，应增大 LoRA 的秩以提升模型表达能力"
      },
      {
        "label": "B",
        "text": "在数据质量有保障时，增大数据量、多样化通常能提升微调效果"
      },
      {
        "label": "C",
        "text": "LoRA 微调需求数据量比预训练要小"
      },
      {
        "label": "D",
        "text": "同等数据量下（1000 条），LoRA 微调效果接近全参微调"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 189,
    "origin": "local-question-bank",
    "meta": "题库第 189 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "开发过程中，你注意到系统日志显示大模型对某工具函数调用频率异常高，但调用结果经\n常出错，最可能原因是什么？",
    "options": [
      {
        "label": "A",
        "text": "大模型的计算资源不足"
      },
      {
        "label": "B",
        "text": "该工具函数的调用接口存在安全漏洞"
      },
      {
        "label": "C",
        "text": "该工具函数的描述过于宽泛，导致大模型误以为适用于多种任务"
      },
      {
        "label": "D",
        "text": "用户输入错误导致大模型误调用该工具"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 190,
    "origin": "local-question-bank",
    "meta": "题库第 190 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪项是流式输出的主要优势？",
    "options": [
      {
        "label": "A",
        "text": "降低模型推理错误率"
      },
      {
        "label": "B",
        "text": "避免使用负载均衡"
      },
      {
        "label": "C",
        "text": "提升用户感知的响应速度"
      },
      {
        "label": "D",
        "text": "减少服务器计算资源消耗"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 191,
    "origin": "local-question-bank",
    "meta": "题库第 191 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你维护了一个开发者社区的大模型问答助手，但你发现有人通过上传一些恶意的文章，诱\n导大模型生成恶意代码。从长期防护角度，最根本的解决措施是？",
    "options": [
      {
        "label": "A",
        "text": "输出阶段调用代码静态分析工具"
      },
      {
        "label": "B",
        "text": "在知识库上传阶段扫描文档安全性"
      },
      {
        "label": "C",
        "text": "限制模型生成可执行代码"
      },
      {
        "label": "D",
        "text": "为知识库文档添加数字签名"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 192,
    "origin": "local-question-bank",
    "meta": "题库第 192 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在调用通义千问 API 时设置了 temperature（温度）参数，以下哪种说法是正确的？",
    "options": [
      {
        "label": "A",
        "text": "温度参数越高，候选 Token 的概率值之间的差距会变大，从而带来更高的随机性"
      },
      {
        "label": "B",
        "text": "温度参数越高，低概率的候选 Token 有概率超过高概率的候选 Token 的概率"
      },
      {
        "label": "C",
        "text": "温度参数越高，候选 Token 的概率值会越接近，从而带来更高的随机性"
      },
      {
        "label": "D",
        "text": "温度参数越高，越适合撰写技术报告、代码等有较高确定性需求的场景"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 193,
    "origin": "local-question-bank",
    "meta": "题库第 193 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "模型微调适合解决哪种任务？",
    "options": [
      {
        "label": "A",
        "text": "数据量极小的任务"
      },
      {
        "label": "B",
        "text": "需要学习庞大知识库的任务"
      },
      {
        "label": "C",
        "text": "需要模型学习专业领域知识的任务"
      },
      {
        "label": "D",
        "text": "数据分布剧烈漂移的任务"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 194,
    "origin": "local-question-bank",
    "meta": "题库第 194 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你希望大模型客服在处理模糊请求时（如用户说 “我想订票”），能主动追问必要信息（如\n时间、地点），以下哪种提示词设计最有效？",
    "options": [
      {
        "label": "A",
        "text": "你是一个订票客服人员。请根据用户提供的信息来回答问题或进行订票。"
      },
      {
        "label": "B",
        "text": "你是一个订票客服人员。对于订票问题，如果信息不完整，应询问用户，直到获取了完整的\n出发地、目的地、时间信息。如果是其他票务问题，则正常回答。"
      },
      {
        "label": "C",
        "text": "你是一个细心的订票客服人员。注意每次回复后必须追加一个问题，例如 “请问需要补充什\n么信息？”"
      },
      {
        "label": "D",
        "text": "你是一个订票客服人员。对于订票问题，如果信息不完整，请向用户主动询问订票相关信息。\n如果是其他票务问题，则正常回答。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 195,
    "origin": "local-question-bank",
    "meta": "题库第 195 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "游戏公司开发 AI 数字人 NPC 时，以下哪项技术要求目前最难实现？",
    "options": [
      {
        "label": "A",
        "text": "根据玩家情绪调整对话语气"
      },
      {
        "label": "B",
        "text": "识别语音指令执行简单任务"
      },
      {
        "label": "C",
        "text": "实时生成符合角色设定的剧情分支"
      },
      {
        "label": "D",
        "text": "通过动作捕捉复现预设舞蹈动作"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 196,
    "origin": "local-question-bank",
    "meta": "题库第 196 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在 qwen2.5 - 1.5b 模型微调时，训练损失和验证损失在快速下降，以下说法正确的是？\n选项：",
    "options": [
      {
        "label": "A",
        "text": "说明模型已收敛，可停止训练"
      },
      {
        "label": "B",
        "text": "说明模型开始过拟合，需立即停止"
      },
      {
        "label": "C",
        "text": "说明学习率设置过高，需调小"
      },
      {
        "label": "D",
        "text": "说明训练策略有效，应继续训练"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 197,
    "origin": "local-question-bank",
    "meta": "题库第 197 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你开发了一个 RAG 应用，用户反馈回复效果不佳。你通过后台日志发现用户的输入有时\n缺少信息，如 “我要读研”、“请假”，你应该优先进行哪方面的优化？",
    "options": [
      {
        "label": "A",
        "text": "更换检索速度更快的向量数据库"
      },
      {
        "label": "B",
        "text": "调整大模型的 top_p 参数"
      },
      {
        "label": "C",
        "text": "结合历史常见问题，使用大模型对 query 进行改写"
      },
      {
        "label": "D",
        "text": "优化文档切分策略"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 198,
    "origin": "local-question-bank",
    "meta": "题库第 198 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "哪种形式可以用作提示词的分隔符？",
    "options": [
      {
        "label": "A",
        "text": "XML 标签"
      },
      {
        "label": "B",
        "text": "<|CO|>"
      },
      {
        "label": "C",
        "text": "大大"
      },
      {
        "label": "D",
        "text": "…"
      },
      {
        "label": "E",
        "text": "##"
      }
    ],
    "answer": [
      "A",
      "B",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 199,
    "origin": "local-question-bank",
    "meta": "题库第 199 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "faithfulness、answer_relevancy、context_recall、context_precision 这些指标中，\n哪些指标仅评估检索阶段的性能？",
    "options": [
      {
        "label": "A",
        "text": "context_precision"
      },
      {
        "label": "B",
        "text": "answer_relevancy"
      },
      {
        "label": "C",
        "text": "context_recall"
      },
      {
        "label": "D",
        "text": "faithfulness"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "检索阶段的核心是召回率（recall）和精准率（precision），因此选 A 和 C。其他指标\n涉及生成答案的质量，属于后续阶段。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 200,
    "origin": "local-question-bank",
    "meta": "题库第 200 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些任务可以使用 ffmpeg 完成？",
    "options": [
      {
        "label": "A",
        "text": "提取视频中的音频。"
      },
      {
        "label": "B",
        "text": "调整视频的分辨率。"
      },
      {
        "label": "C",
        "text": "训练一个语音识别模型。"
      },
      {
        "label": "D",
        "text": "将多个视频片段合并成一个视频。"
      },
      {
        "label": "E",
        "text": "为视频添加水印。"
      },
      {
        "label": "F",
        "text": "转换视频格式（例如 mp4 到 avi）"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E",
      "F"
    ],
    "explanation": "FFmpeg 仅用于音视频处理，不能训练 AI 模型（需使用 PyTorch、TensorFlow 等框架）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 201,
    "origin": "local-question-bank",
    "meta": "题库第 201 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在 RAGAS 中 ，answer_correctness 由哪些指标共同计算得来?",
    "options": [
      {
        "label": "A",
        "text": "answer 与 context 的语义相似度；"
      },
      {
        "label": "B",
        "text": "answer 与 ground_truth 的语义相似度；"
      },
      {
        "label": "C",
        "text": "answer 与 query 的一致性；"
      },
      {
        "label": "D",
        "text": "基于 ground_truth 与 answer 计算 answer 的事实准确性；"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "A 和 C 属于其他 RAGAS 指标（如 faithfulness 和 answer_relevancy）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 202,
    "origin": "local-question-bank",
    "meta": "题库第 202 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在实现大模型辅助的新员工帮助应用中，以下哪些建议有助于提升用户体验?",
    "options": [
      {
        "label": "A",
        "text": "为每个任务定制详细的系统提示词，确保大模型理解上下文。"
      },
      {
        "label": "B",
        "text": "限制用户查询长度，因为长文本可能导致响应延迟或理解错误。"
      },
      {
        "label": "C",
        "text": "引入多轮对话机制，允许用户基于大模型的初步回应进一步细化需求。"
      },
      {
        "label": "D",
        "text": "由于大模型的准确性极高，无需提供反馈或修正机制。"
      },
      {
        "label": "E",
        "text": "实现自动检测用户查询类型并调用相应的大模型处理策略，无需用户指定任务类型。"
      }
    ],
    "answer": [
      "A",
      "C",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 203,
    "origin": "local-question-bank",
    "meta": "题库第 203 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "关于图片合规检查的技术手段，下列说法正确的有哪些?",
    "options": [
      {
        "label": "A",
        "text": "可以使用目标检测算法如 YOLO 系列检测图片中的敏感物体，例如武器。"
      },
      {
        "label": "B",
        "text": "OCR 技术可以用于提取图片中的文字信息，用于后续的文本合规检测。"
      },
      {
        "label": "C",
        "text": "水印和品牌标志检查与合规性无关，不需要进行检测。"
      },
      {
        "label": "D",
        "text": "图片内容检测只能依靠人工审核，无法使用深度学习模型进行自动化分类。"
      },
      {
        "label": "E",
        "text": "PHash 算法可以用于版权检查，通过比较图像指纹识别相似图像。"
      },
      {
        "label": "F",
        "text": "卷积神经网络（CNN）可以用于对图片内容的合规性进行分类，例如识别暴力内容。"
      }
    ],
    "answer": [
      "A",
      "B",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 204,
    "origin": "local-question-bank",
    "meta": "题库第 204 题",
    "category": "基础原理",
    "difficulty": "高",
    "kind": "multiple",
    "question": "哪些代码段涉及文本序列化和标准化?",
    "options": [
      {
        "label": "A",
        "text": "tokenizer.texts_to_sequences(texts)"
      },
      {
        "label": "B",
        "text": "pad_sequences(sequences,padding='post')"
      },
      {
        "label": "C",
        "text": "vocab_size=len(tokenizer.word_index)+1"
      },
      {
        "label": "D",
        "text": "sequences =[seq[:MAX_SEQ_LEN] for seq in sequences]"
      },
      {
        "label": "E",
        "text": "texts =[preprocess(text)for text in texts]\nF .embedding_matrix=np.zeros((vocab_size,EMBEDDING_DIM))"
      }
    ],
    "answer": [
      "A",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 205,
    "origin": "local-question-bank",
    "meta": "题库第 205 题",
    "category": "企业落地",
    "difficulty": "高",
    "kind": "multiple",
    "question": "以下哪些代码片段可以有效地对用户输入进行清洗和预处理，以提高大模型应用的安全性?",
    "options": [
      {
        "label": "A",
        "text": "将用户输入中的 emoji 表情符号替换为文本描述。"
      },
      {
        "label": "B",
        "text": "将用户输入转换为小写。"
      },
      {
        "label": "C",
        "text": "限制用户输入的长度。"
      },
      {
        "label": "D",
        "text": "去除用户输入中的 HTML 标签。"
      },
      {
        "label": "E",
        "text": "将用户输入中的 URL 替换为特殊的占位符。"
      },
      {
        "label": "F",
        "text": "先把英文全部翻译为中文。"
      }
    ],
    "answer": [
      "A",
      "D",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 206,
    "origin": "local-question-bank",
    "meta": "题库第 206 题",
    "category": "微调与评测",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在大语言模型微调的训练循环中，哪些步骤是必须包含的?",
    "options": [
      {
        "label": "A",
        "text": "超参数调整"
      },
      {
        "label": "B",
        "text": "模型保存"
      },
      {
        "label": "C",
        "text": "正向传播"
      },
      {
        "label": "D",
        "text": "梯度更新"
      },
      {
        "label": "E",
        "text": "梯度裁剪"
      },
      {
        "label": "F",
        "text": "反向传播"
      }
    ],
    "answer": [
      "C",
      "D",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 207,
    "origin": "local-question-bank",
    "meta": "题库第 207 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "优化 RAG 应用时，需要考虑哪些因素?",
    "options": [
      {
        "label": "A",
        "text": "系统的可维护性和可扩展性。"
      },
      {
        "label": "B",
        "text": "最新的深度学习模型和算法。"
      },
      {
        "label": "C",
        "text": "文档的结构和内容特点。"
      },
      {
        "label": "D",
        "text": "大模型的解析方式和理解能力。"
      },
      {
        "label": "E",
        "text": "检索的效率和速度。"
      },
      {
        "label": "F",
        "text": "用户提问的习惯和可能的提问方式。"
      }
    ],
    "answer": [
      "C",
      "D",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 208,
    "origin": "local-question-bank",
    "meta": "题库第 208 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "multiple",
    "question": "在 APIAssistantAgent 的 query 方法中，dashscope.Runs.wait 的作用是什么？\npython\nclass APIAssistantAgent(AgentModule):\ndef query(self, query: str):\n\"\"\"\nquery: string, the query string to the assistant. e.g. Who is the Jack Chou?\n\"\"\"\nmessage = dashscope.Messages.create(self.thread.id, content=query)\nmessage_run = dashscope.Runs.create(self.thread.id, assistant_id=self.assistant.id)\nrun_status = dashscope.Runs.wait(message_run.id, thread_id=self.thread.id)\nif run_status.required_action:\nself._forward_and_submit_outputs(run_status)\nrun_status = dashscope.Runs.wait(run_status.id, thread_id=self.thread.id)\nmsgs = dashscope.Messages.list(self.thread.id)\nanswer = json.loads(json.dumps(msgs, default=lambda o:\no.__dict__))['data'][0]['content'][0]['text']['value']\nreturn answer",
    "options": [
      {
        "label": "A",
        "text": "返回请求的实时进度，对于调试非常有用"
      },
      {
        "label": "B",
        "text": "等待所有的辅助工具输出，确保信息的完整性"
      },
      {
        "label": "C",
        "text": "监听后台请求，并在用户的等待期间消耗资源"
      },
      {
        "label": "D",
        "text": "确保所有消息都已处理并存储好"
      },
      {
        "label": "E",
        "text": "阻塞当前线程，直到请求的响应准备好为止"
      },
      {
        "label": "F",
        "text": "提供异步呼叫的机制，以提升查询响应速度"
      }
    ],
    "answer": [
      "B",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 209,
    "origin": "local-question-bank",
    "meta": "题库第 209 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下哪些选项属于流式输出相比于非流式输出的优势？",
    "options": [
      {
        "label": "A",
        "text": "能够提升大模型回复的效果"
      },
      {
        "label": "B",
        "text": "能够给用户带来良好的阅读体验"
      },
      {
        "label": "C",
        "text": "能够加快大模型回复的速度"
      },
      {
        "label": "D",
        "text": "在网络连接时不会造成可能存在的超时错误"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "流式输出的核心优势是 优化用户体验 和 提升网络稳定性，而非直接影响模型性能。适\n用于实时交互场景如聊天机器人、长文本生成，但需结合前端优化以最大化用户体验提升。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 210,
    "origin": "local-question-bank",
    "meta": "题库第 210 题",
    "category": "企业落地",
    "difficulty": "高",
    "kind": "multiple",
    "question": "以下哪些选项是 abstract_generator 函数中提示词模板的关键组成部分？\npython\ndef abstract_generator(document):\nprompt_template=\"\"\"【角色背景】\n你是一个专业的审稿人，你将阅读文稿，并生成摘要\n【任务要求】\n你将看到一篇文章。请提取文章的主旨。\n【输出要求】\n请以 json 格式输出，不要输出其他内容\n如{\"abstract\":\"xxx\"}\n摘要本身的内容不超过 40 个字\n【用户输入】\n以下是用户输入，请审阅：\n\"\"\"\nquery=prompt_template+document\nQ_S(system,query)",
    "options": [
      {
        "label": "A",
        "text": "任务要求描述"
      },
      {
        "label": "B",
        "text": "角色背景设定"
      },
      {
        "label": "C",
        "text": "输出格式要求"
      },
      {
        "label": "D",
        "text": "错误处理机制"
      },
      {
        "label": "E",
        "text": "用户输入示例"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 211,
    "origin": "local-question-bank",
    "meta": "题库第 211 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下选项中属于使用分隔符的主要目的有哪些？",
    "options": [
      {
        "label": "A",
        "text": "规范化文档格式"
      },
      {
        "label": "B",
        "text": "明确提示词各要素之间的界限"
      },
      {
        "label": "C",
        "text": "使文档看起来更复杂"
      },
      {
        "label": "D",
        "text": "增加文字数量"
      },
      {
        "label": "E",
        "text": "随意分割文本"
      },
      {
        "label": "F",
        "text": "提高模型的运行速度"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 212,
    "origin": "local-question-bank",
    "meta": "题库第 212 题",
    "category": "微调与评测",
    "difficulty": "高",
    "kind": "multiple",
    "question": "在以下代码段中，哪些是设置模型训练参数的例子？",
    "options": [
      {
        "label": "A",
        "text": "learning_rate = 0.001"
      },
      {
        "label": "B",
        "text": "model=\"qwen-7b - chat\""
      },
      {
        "label": "C",
        "text": "device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')"
      },
      {
        "label": "D",
        "text": "optimizer = AdamW(model.parameters(), lr=learning_rate)"
      },
      {
        "label": "E",
        "text": "num_epochs = 3"
      },
      {
        "label": "F",
        "text": "batch_size = 64"
      }
    ],
    "answer": [
      "A",
      "D",
      "E",
      "F"
    ],
    "explanation": "直接控制训练过程（如学习率、批次大小），可通过调整影响模型性能（如 epoch 数）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 213,
    "origin": "local-question-bank",
    "meta": "题库第 213 题",
    "category": "推理与部署",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些场景适合使用流式对话 LLM_MODEL.stream_chat (messages)？",
    "options": [
      {
        "label": "A",
        "text": "实时聊天机器人，需要立即响应用户输入。"
      },
      {
        "label": "B",
        "text": "需要对大模型的输出进行实时监控和干预的场景。"
      },
      {
        "label": "C",
        "text": "用户需要快速获得初步结果，后续可以继续补充信息完善结果。"
      },
      {
        "label": "D",
        "text": "只需要一次性返回完整结果的简单任务，例如翻译单个单词。"
      },
      {
        "label": "E",
        "text": "需要处理长文本输入的场景，可以逐步返回结果，避免超时。"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E"
    ],
    "explanation": "D 简单任务无实时交互需求，流式反而增加复杂度",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 214,
    "origin": "local-question-bank",
    "meta": "题库第 214 题",
    "category": "企业落地",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些措施可以提高大模型在私域场景下的安全性？",
    "options": [
      {
        "label": "A",
        "text": "对相关人员进行安全培训"
      },
      {
        "label": "B",
        "text": "建立完善的安全 incident 响应机制"
      },
      {
        "label": "C",
        "text": "使用开源的数据管理软件"
      },
      {
        "label": "D",
        "text": "将所有数据存储在云端"
      },
      {
        "label": "E",
        "text": "定期更新大模型和相关软件"
      },
      {
        "label": "F",
        "text": "对大模型进行持续的安全评估和测试"
      }
    ],
    "answer": [
      "A",
      "B",
      "E",
      "F"
    ],
    "explanation": "核心措施：人员培训（A）+ 应急机制（B）+ 持续更新（E）+ 安全测试（F）\n需避免：盲目依赖开源（C）或云端（D），需结合业务需求定制方案",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 215,
    "origin": "local-question-bank",
    "meta": "题库第 215 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "Assistant API 的 Assistant 类的各项功能中涵盖了以下哪些操作？",
    "options": [
      {
        "label": "A",
        "text": "删除"
      },
      {
        "label": "B",
        "text": "更新"
      },
      {
        "label": "C",
        "text": "剪切"
      },
      {
        "label": "D",
        "text": "创建"
      },
      {
        "label": "E",
        "text": "复制"
      },
      {
        "label": "F",
        "text": "列举"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 216,
    "origin": "local-question-bank",
    "meta": "题库第 216 题",
    "category": "微调与评测",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在监控大语言模型训练性能时，哪些指标是常用的？",
    "options": [
      {
        "label": "A",
        "text": "训练时间"
      },
      {
        "label": "B",
        "text": "生成速度"
      },
      {
        "label": "C",
        "text": "batch size"
      },
      {
        "label": "D",
        "text": "精准率"
      },
      {
        "label": "E",
        "text": "损失函数值"
      },
      {
        "label": "F",
        "text": "准确率"
      }
    ],
    "answer": [
      "A",
      "B",
      "E"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 217,
    "origin": "local-question-bank",
    "meta": "题库第 217 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你想使用 Qwen - Max 从一段冗长的课程文本中提炼出关键信息，用于创建 PPT 脚本。\n以下哪个提示词最合适？",
    "options": [
      {
        "label": "A",
        "text": "用更少的字概括这段文字"
      },
      {
        "label": "B",
        "text": "缩短这段文字"
      },
      {
        "label": "C",
        "text": "从以下课程文本中提取关键信息，生成一个简洁的 PPT 脚本大纲，突出重点内容，并控制在\n5 个要点以内。"
      },
      {
        "label": "D",
        "text": "把这段文字变成 PPT"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 218,
    "origin": "local-question-bank",
    "meta": "题库第 218 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在设定大语言模型的训练参数时，哪个参数可以影响模型每次更新时所考虑的数据量，并\n间接影响到模型收敛速度和内存使用？",
    "options": [
      {
        "label": "A",
        "text": "学习率"
      },
      {
        "label": "B",
        "text": "正则化"
      },
      {
        "label": "C",
        "text": "批大小"
      },
      {
        "label": "D",
        "text": "动态学习率策略"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 219,
    "origin": "local-question-bank",
    "meta": "题库第 219 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "StorageContext.from_defaults (persist_dir=PERSIST_DIR) 的作用是什么？",
    "options": [
      {
        "label": "A",
        "text": "创建一个新的 StorageContext 对象，并使用默认配置，但指定持久化目录。"
      },
      {
        "label": "B",
        "text": "将 StorageContext 对象保存到 PERSIST_DIR。"
      },
      {
        "label": "C",
        "text": "从 PERSIST_DIR 加载 StorageContext 对象。"
      },
      {
        "label": "D",
        "text": "创建一个默认的 StorageContext 对象，并忽略 PERSIST_DIR。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 220,
    "origin": "local-question-bank",
    "meta": "题库第 220 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方法不属于常见的文档切片方法？",
    "options": [
      {
        "label": "A",
        "text": "按词性分割"
      },
      {
        "label": "B",
        "text": "按 token 长度分割"
      },
      {
        "label": "C",
        "text": "按语义分割"
      },
      {
        "label": "D",
        "text": "按字符分割"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 221,
    "origin": "local-question-bank",
    "meta": "题库第 221 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方式不符合 Multi-Agent 的处理思想？",
    "options": [
      {
        "label": "A",
        "text": "将文档的标题改写、表格单元格改写和语义分割都交给同一个大模型一次性完成。"
      },
      {
        "label": "B",
        "text": "使用 DashScopeParse 解析文档结构，再使用通义千问 API 润色文本。"
      },
      {
        "label": "C",
        "text": "使用规则引擎处理简单的文本格式转换，使用大模型处理复杂的语义理解任务。"
      },
      {
        "label": "D",
        "text": "根据不同的子任务需求，选择不同的模型类型和参数。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "Multi-Agent 的核心原则,任务分解将复杂问题拆解为子任务。专业化分配为每个子任务\n选择最优工具（规则引擎、小模型、大模型等）,协同流程：通过管道（Pipeline）或消息传递\n整合结果。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 222,
    "origin": "local-question-bank",
    "meta": "题库第 222 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在大语言模型微调的训练循环中，哪个步骤负责计算模型输出与真实标签之间的差异？",
    "options": [
      {
        "label": "A",
        "text": "反向传播"
      },
      {
        "label": "B",
        "text": "参数初始化"
      },
      {
        "label": "C",
        "text": "梯度更新"
      },
      {
        "label": "D",
        "text": "正向传播"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 223,
    "origin": "local-question-bank",
    "meta": "题库第 223 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种文档切片方法能够更好地保持句子的完整性？",
    "options": [
      {
        "label": "A",
        "text": "基于语义的切片，通过 markdown 文档结构进行"
      },
      {
        "label": "B",
        "text": "基于句子的切片"
      },
      {
        "label": "C",
        "text": "随机切片"
      },
      {
        "label": "D",
        "text": "基于语义的切片，通过嵌入模型计算语义断点"
      },
      {
        "label": "E",
        "text": "基于字符切片"
      },
      {
        "label": "F",
        "text": "基于固定 token 长度切片"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 224,
    "origin": "local-question-bank",
    "meta": "题库第 224 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪段代码实现了模型训练过程中的损失函数计算？",
    "options": [
      {
        "label": "A",
        "text": "for epoch in range(num_epochs):"
      },
      {
        "label": "B",
        "text": "optimizer.zero_grad()"
      },
      {
        "label": "C",
        "text": "with torch.no_grad(): correct +=(predicted ==labels).sum().item()"
      },
      {
        "label": "D",
        "text": "loss =F.nll_loss(output,target,reduction='sum')"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 225,
    "origin": "local-question-bank",
    "meta": "题库第 225 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "下面哪个 Python 库函数常用于计算 F1 分数？",
    "options": [
      {
        "label": "A",
        "text": "sklearn.metrics.recall_score"
      },
      {
        "label": "B",
        "text": "sklearn.metrics.accuracy_score"
      },
      {
        "label": "C",
        "text": "sklearn.metrics.f1_score"
      },
      {
        "label": "D",
        "text": "sklearn.metrics.precision_score"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 226,
    "origin": "local-question-bank",
    "meta": "题库第 226 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个提示词要素用于约束大模型的应答风格，使其符合特定人群的阅读习惯？",
    "options": [
      {
        "label": "A",
        "text": "角色（Role）"
      },
      {
        "label": "B",
        "text": "输出格式（Output Fomat）"
      },
      {
        "label": "C",
        "text": "上下文（Context）"
      },
      {
        "label": "D",
        "text": "受众（Audience）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 227,
    "origin": "local-question-bank",
    "meta": "题库第 227 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在微调大语言模型的过程中，什么是用来衡量模型在每个训练批次上表现的一个标准？",
    "options": [
      {
        "label": "A",
        "text": "准确率"
      },
      {
        "label": "B",
        "text": "训练时间"
      },
      {
        "label": "C",
        "text": "测试误差"
      },
      {
        "label": "D",
        "text": "损失函数"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 228,
    "origin": "local-question-bank",
    "meta": "题库第 228 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种情况更适合使用代码解释器插件而不是直接使用大模型？",
    "options": [
      {
        "label": "A",
        "text": "将一组文档按主题分类"
      },
      {
        "label": "B",
        "text": "分析一段文本的情感"
      },
      {
        "label": "C",
        "text": "从用户评论中提取关键信息"
      },
      {
        "label": "D",
        "text": "计算两组数据之间的皮尔逊相关系数"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 229,
    "origin": "local-question-bank",
    "meta": "题库第 229 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "向量数据库的主要作用是什么？",
    "options": [
      {
        "label": "A",
        "text": "存储和管理大量的关系型数据。"
      },
      {
        "label": "B",
        "text": "存储和管理大量的图像 。"
      },
      {
        "label": "C",
        "text": "存储和管理大量的向量数据，并提供高效的相似性检索。"
      },
      {
        "label": "D",
        "text": "存储和管理大量的文本数据，并提供全文检索功能。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "向量数据库的核心价值在于高效处理向量相似性搜索，而非结构化数据或传统检索",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 230,
    "origin": "local-question-bank",
    "meta": "题库第 230 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个数据结构更适合用于实现关键词匹配，以提高匹配效率",
    "options": [
      {
        "label": "A",
        "text": "栈"
      },
      {
        "label": "B",
        "text": "数组"
      },
      {
        "label": "C",
        "text": "链表"
      },
      {
        "label": "D",
        "text": "字典树"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "字典树：匹配关键词“cat”只需依次比较 c→a→t，路径唯一，数组/链表：需遍历所\n有关键词逐个比较",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 231,
    "origin": "local-question-bank",
    "meta": "题库第 231 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方法最适合用于明确指定大模型输出的格式和类型？",
    "options": [
      {
        "label": "A",
        "text": "仅使用上下文（Context）"
      },
      {
        "label": "B",
        "text": "仅使用角色（Role）"
      },
      {
        "label": "C",
        "text": "仅使用任务目标（Object）"
      },
      {
        "label": "D",
        "text": "结合输出格式（Output Format）和样例（Sample）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 232,
    "origin": "local-question-bank",
    "meta": "题库第 232 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "设计程序时，一般不会设计为调用一次大模型就处理完所有任务。下列关于如上说法的分\n析中，错误的是哪一项？",
    "options": [
      {
        "label": "A",
        "text": "单个大模型无法处理多种格式的文件。"
      },
      {
        "label": "B",
        "text": "可以根据任务特点选择合适的模型和参数。"
      },
      {
        "label": "C",
        "text": "难以同时保证每项工作的质量。"
      },
      {
        "label": "D",
        "text": "可以分步优化，提高整体处理效率和成本。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 233,
    "origin": "local-question-bank",
    "meta": "题库第 233 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "通过 LlamaIndex 创建 RAG 应用时，一份知识文件是如何传入 RAG 应用的，请选择顺序：",
    "options": [
      {
        "label": "A",
        "text": "Node 对象 - query_engine-Document 对象 - index"
      },
      {
        "label": "B",
        "text": "Document 对象 - Node 对象 - index-query_engine"
      },
      {
        "label": "C",
        "text": "Node 对象 - Document 对象 - index-query_engine"
      },
      {
        "label": "D",
        "text": "Document 对象 - index-Node 对象 - query_engine"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 234,
    "origin": "local-question-bank",
    "meta": "题库第 234 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "如果要修改摘要生成函数，使其生成的摘要不超过 80 个字，应该如何修改？",
    "options": [
      {
        "label": "A",
        "text": "假设生成结果为 query，生成结果后添加 query=query [:80]。"
      },
      {
        "label": "B",
        "text": "以上修改方法均不正确。"
      },
      {
        "label": "C",
        "text": "在提示词部分明确写出摘要本身的内容不超过 80 个字。"
      },
      {
        "label": "D",
        "text": "假设输入的文档为 document，在函数开头添加"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 235,
    "origin": "local-question-bank",
    "meta": "题库第 235 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方法最适合用于解析 PDF 和 Word 文档中的文本内容，以便进行后续的 RAG 处\n理？",
    "options": [
      {
        "label": "A",
        "text": "使用正则表达式直接提取文本。"
      },
      {
        "label": "B",
        "text": "手动复制粘贴文本内容。"
      },
      {
        "label": "C",
        "text": "使用光学字符识别（OCR）技术。"
      },
      {
        "label": "D",
        "text": "使用专门的库，例如 Python 的 PyPDF2 和 python - docx。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 236,
    "origin": "local-question-bank",
    "meta": "题库第 236 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "关于输入数据的描述，以下哪项是正确的？",
    "options": [
      {
        "label": "A",
        "text": "输入数据应当明确具体含义及其用途"
      },
      {
        "label": "B",
        "text": "输入数据不影响模型输出格式"
      },
      {
        "label": "C",
        "text": "输入数据是可选的"
      },
      {
        "label": "D",
        "text": "输入数据仅用于生成样例"
      },
      {
        "label": "E",
        "text": "输入数据无需说明"
      },
      {
        "label": "F",
        "text": "输入数据可以通过模糊的引导词来定义其作用"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 237,
    "origin": "local-question-bank",
    "meta": "题库第 237 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下关于基于规则的文本合规检查方法的描述，哪一项是不正确的？",
    "options": [
      {
        "label": "A",
        "text": "对于特定高风险场景效果显著。"
      },
      {
        "label": "B",
        "text": "需要维护一个规则库，例如包含正则表达式、敏感词或模式。"
      },
      {
        "label": "C",
        "text": "规则更新可能不及时，人工维护成本较高。"
      },
      {
        "label": "D",
        "text": "具有很强的数据泛化能力，可以有效识别新的变种。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 238,
    "origin": "local-question-bank",
    "meta": "题库第 238 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "用户向基于 RAG 的智能答疑机器人提交了一张包含敏感信息的图片进行咨询。根据最佳\n实践，最早应该在哪个阶段进行内容安全合规检查以阻止敏感信息泄露？",
    "options": [
      {
        "label": "A",
        "text": "机器人根据用户图片检索时"
      },
      {
        "label": "B",
        "text": "机器人响应返回答案之后检查"
      },
      {
        "label": "C",
        "text": "在机器人处理图片之前检查"
      },
      {
        "label": "D",
        "text": "将答案返回给用户之前检查"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 239,
    "origin": "local-question-bank",
    "meta": "题库第 239 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在提示词构建中，哪个要素用于指定大模型的回应风格或语气？",
    "options": [
      {
        "label": "A",
        "text": "输出格式"
      },
      {
        "label": "B",
        "text": "样例"
      },
      {
        "label": "C",
        "text": "任务目标"
      },
      {
        "label": "D",
        "text": "上下文"
      },
      {
        "label": "E",
        "text": "输入数据"
      },
      {
        "label": "F",
        "text": "角色"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 240,
    "origin": "local-question-bank",
    "meta": "题库第 240 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种说法最能体现 RAG 的核心思想？",
    "options": [
      {
        "label": "A",
        "text": "RAG 是一种利用大语言模型进行知识图谱构建的技术。"
      },
      {
        "label": "B",
        "text": "RAG 是一种通过微调大语言模型来适应特定领域问答的技术。"
      },
      {
        "label": "C",
        "text": "RAG 是一种利用大语言模型直接生成最终答案的技术。"
      },
      {
        "label": "D",
        "text": "RAG 是一种将大语言模型与外部知识库结合，提升模型问答能力的技术"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 241,
    "origin": "local-question-bank",
    "meta": "题库第 241 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "single",
    "question": "如何获取大模型返回信息的文本内容？\npython\nimport osfrom openai import OpenAI\nclient=OpenAI(\napi_key=os.getenv(\"DASHSCOPE_API_KEY\"),\nbase_url=\"https://dashscope.aliyuncs.com/compatible-mode/v1\")\ncompletion=client.chat.completions.create(\nmodel=\"qwen-max\",\nmessages=[{\"role\":\"user\",\"content\":\" 你 是\n谁?\"}])print(completion.choices[0].message.content)",
    "options": [
      {
        "label": "A",
        "text": "completion.choices[0]"
      },
      {
        "label": "B",
        "text": "completion.message.content"
      },
      {
        "label": "C",
        "text": "completion.choices[0].message.content"
      },
      {
        "label": "D",
        "text": "completion.choices.content"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 242,
    "origin": "local-question-bank",
    "meta": "题库第 242 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个用户查询语句无法有效地指导大模型进行文本摘要？",
    "options": [
      {
        "label": "A",
        "text": "请总结以下文章的主要内容：..."
      },
      {
        "label": "B",
        "text": "提取以下文本的关键词：..."
      },
      {
        "label": "C",
        "text": "请翻译以下文章：..."
      },
      {
        "label": "D",
        "text": "将以下文章压缩到 100 字以内：..."
      },
      {
        "label": "E",
        "text": "用一句话概括以下文字："
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 243,
    "origin": "local-question-bank",
    "meta": "题库第 243 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "在调用百炼大模型接口时，如何指定用户的输入内容？",
    "options": [
      {
        "label": "A",
        "text": "将用户输入内容作为'messages'列表中字典的'content'字段的值传入"
      },
      {
        "label": "B",
        "text": "将用户输入内容作为 model 参数的值传入"
      },
      {
        "label": "C",
        "text": "将用户输入内容作为 api_key 参数的值传入"
      },
      {
        "label": "D",
        "text": "将用户输入内容作为 base_url 参数的值传入"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 244,
    "origin": "local-question-bank",
    "meta": "题库第 244 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "通过 LlamaIndex 创建 RAG 应用时，node_postprocessors 的作用是？",
    "options": [
      {
        "label": "A",
        "text": "设置召回文本段个数"
      },
      {
        "label": "B",
        "text": "修改 prompt 模板"
      },
      {
        "label": "C",
        "text": "开启句子窗口检索"
      },
      {
        "label": "D",
        "text": "进行后处理，如相似度阈值、rerank 等"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 245,
    "origin": "local-question-bank",
    "meta": "题库第 245 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在检测文档内容中是否存在营销表达时，下列哪种方法可以更全面地识别问题？",
    "options": [
      {
        "label": "A",
        "text": "识别有内容错误的部分"
      },
      {
        "label": "B",
        "text": "逐条单独识别营销词汇"
      },
      {
        "label": "C",
        "text": "一次性生成所有类型的识别结果"
      },
      {
        "label": "D",
        "text": "让大模型自动修改内容"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 246,
    "origin": "local-question-bank",
    "meta": "题库第 246 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在使用 Assistant API 时，如何验证 API 请求是否成功？",
    "options": [
      {
        "label": "A",
        "text": "if response.status_code ==HTTPStatus.CREATED:"
      },
      {
        "label": "B",
        "text": "if response.status_code ==HTTPStatus.BAD_REQUEST:"
      },
      {
        "label": "C",
        "text": "if response.status_code ==HTTPStatus.OK:"
      },
      {
        "label": "D",
        "text": "if response.status_code==HTTPStatus.NOT_FOUND:"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 247,
    "origin": "local-question-bank",
    "meta": "题库第 247 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在大语言模型微调训练中，哪一步骤涉及到计算损失函数关于模型参数的梯度？",
    "options": [
      {
        "label": "A",
        "text": "正向传播"
      },
      {
        "label": "B",
        "text": "批标准化"
      },
      {
        "label": "C",
        "text": "优化算法选择"
      },
      {
        "label": "D",
        "text": "反向传播"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 248,
    "origin": "local-question-bank",
    "meta": "题库第 248 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "single",
    "question": "API AssistantAgent 示例代码 verify_status_code 函数的作用是什么？\npython\ndef verify_status_code(res):\nif res.status_code !=HTTPStatus.OK:\nprint(\"Failed:\")\nprint(res)\nsys.exit(res.status_code)",
    "options": [
      {
        "label": "A",
        "text": "验证 function call 的参数是否正确"
      },
      {
        "label": "B",
        "text": "验证用户输入的 query 是否合法"
      },
      {
        "label": "C",
        "text": "验证 Assistant 是否成功创建"
      },
      {
        "label": "D",
        "text": "验证 Thread 是否成功创建"
      },
      {
        "label": "E",
        "text": "验证模型返回的答案是否符合预期"
      },
      {
        "label": "F",
        "text": "验证 API 调用的返回状态码是否为 200"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "示例代码中的 verify_status_code 函数通过检查响应对象的 status_code 属性，判断\nAPI 调用是否成功（HTTP 状态码 200 表示成功）。若状态码不为 200，则打印错误信息并终止\n程序",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 249,
    "origin": "local-question-bank",
    "meta": "题库第 249 题",
    "category": "智能体",
    "difficulty": "高",
    "kind": "single",
    "question": "API AssistantAgent 示例代码_forward_and_submit_outputs 函数的核心功能是什么？\npython\ndef _forward_and_submit_outputs(self,run_status):\n\"get the function name,run and return the function output to the server\"\nfunc_obj=run_status.required_action.submit_tool_outputs.tool_calls[0].function\nfunc_name =func_obj.name\narguments =json.loads(func_obj.arguments)\ntool_outputs=[\n{\n'tool_call_id':\nrun_status.required_action.submit_tool_outputs.tool_calls[0].id,\n'output':json.dumps(self.funcs[func_name](**arguments))\n}\n]\nrun_status =dashscope.Runs.submit_tool_outputs(run_status.id,\nthread_id=self.thread.id,\ntool_outputs=tool_outputs)\nreturn",
    "options": [
      {
        "label": "A",
        "text": "获取 Assistant 的回复"
      },
      {
        "label": "B",
        "text": "创建新的 Assistant"
      },
      {
        "label": "C",
        "text": "创建新的 Thread"
      },
      {
        "label": "D",
        "text": "执行 function call 并将结果提交给服务器"
      },
      {
        "label": "E",
        "text": "等待 Run 完成"
      },
      {
        "label": "F",
        "text": "向 Assistant 提交用户 query"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 250,
    "origin": "local-question-bank",
    "meta": "题库第 250 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "大语言模型微调时，通过调节哪个参数可以直接控制模型学习新知识的速度？",
    "options": [
      {
        "label": "A",
        "text": "批大小"
      },
      {
        "label": "B",
        "text": "学习率"
      },
      {
        "label": "C",
        "text": "训练轮数"
      },
      {
        "label": "D",
        "text": "正则化系数"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 251,
    "origin": "local-question-bank",
    "meta": "题库第 251 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "在 LlamaIndex 中，默认情况下，加载的数据是如何存储的？",
    "options": [
      {
        "label": "A",
        "text": "存储在云服务中"
      },
      {
        "label": "B",
        "text": "存储在文件系统中的特定目录"
      },
      {
        "label": "C",
        "text": "直接写入数据库"
      },
      {
        "label": "D",
        "text": "存储在内存中作为一系列向量嵌入"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "LlamaIndex 默认使用内存存储向量嵌入，其他存储方式需主动配置",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 252,
    "origin": "local-question-bank",
    "meta": "题库第 252 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "如何从百炼大模型的接口返回结果中获取模型生成的文本？",
    "options": [
      {
        "label": "A",
        "text": "python\npythonprint(completion.message.content)"
      },
      {
        "label": "B",
        "text": "python\npythonprint(completion.choices[0].message)"
      },
      {
        "label": "C",
        "text": "python\npythonprint(completion.choices.message.content)"
      },
      {
        "label": "D",
        "text": "python\npythonprint(completion.choices[0].message.content)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 253,
    "origin": "local-question-bank",
    "meta": "题库第 253 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "大语言模型预训练与微调之间的关系是什么？",
    "options": [
      {
        "label": "A",
        "text": "微调发生在预训练之前，用于准备数据"
      },
      {
        "label": "B",
        "text": "预训练和微调是相互独立的过程"
      },
      {
        "label": "C",
        "text": "微调是对预训练模型的初次训练"
      },
      {
        "label": "D",
        "text": "微调是在预训练模型基础上进行的调整优化"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 254,
    "origin": "local-question-bank",
    "meta": "题库第 254 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个分隔符形式不常用于提示词中？",
    "options": [
      {
        "label": "A",
        "text": "plaintext\n<example>...</example>"
      },
      {
        "label": "B",
        "text": "plaintext\n...\n&&&\nPart 1\n&&&\nPart 2"
      },
      {
        "label": "C",
        "text": "plaintext\nSection 1\nSection 2"
      },
      {
        "label": "D",
        "text": "plaintext\n--\n##Title\nContent"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 255,
    "origin": "local-question-bank",
    "meta": "题库第 255 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个任务最适合使用大语言模型？",
    "options": [
      {
        "label": "A",
        "text": "对一组图像进行精确的像素级分割"
      },
      {
        "label": "B",
        "text": "计算一组数据的标准差"
      },
      {
        "label": "C",
        "text": "在一个大型数据集上训练一个复杂的机器学习模型（例如，深度神经网络）"
      },
      {
        "label": "D",
        "text": "检测一组销售数据中的异常值"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 256,
    "origin": "local-question-bank",
    "meta": "题库第 256 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "single",
    "question": "下列代码片段的作用是？\npython\nfrom keras.preprocessing.sequence import pad_sequences\npadded_seqs=pad_sequences(sequences,maxlen=max_len,padding='post',truncating='post\n')",
    "options": [
      {
        "label": "A",
        "text": "序列填充到固定长度"
      },
      {
        "label": "B",
        "text": "文本摘要生成"
      },
      {
        "label": "C",
        "text": "特征缩放"
      },
      {
        "label": "D",
        "text": "文本向量化"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 257,
    "origin": "local-question-bank",
    "meta": "题库第 257 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "作为应用开发者，如果想要让大模型避免回答与个人隐私相关的问题，最推荐在哪个角色\n中设置相应的限制？",
    "options": [
      {
        "label": "A",
        "text": "user"
      },
      {
        "label": "B",
        "text": "assistant"
      },
      {
        "label": "C",
        "text": "任何角色都可以"
      },
      {
        "label": "D",
        "text": "system"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 258,
    "origin": "local-question-bank",
    "meta": "题库第 258 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "微调大语言模型的基本步骤不包括以下哪一项？",
    "options": [
      {
        "label": "A",
        "text": "评估微调后模型在特定任务上的表现"
      },
      {
        "label": "B",
        "text": "选择或设计特定任务的数据集"
      },
      {
        "label": "C",
        "text": "使用特定任务数据对预训练模型进行再训练"
      },
      {
        "label": "D",
        "text": "对预训练模型的所有参数进行随机初始化"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 259,
    "origin": "local-question-bank",
    "meta": "题库第 259 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪个选项最适合作为系统角色提示词，用于构建一个可以进行代码审查的 AI 助手？",
    "options": [
      {
        "label": "A",
        "text": "{\"role\":\"system\",\"content\":\"你是一个资深代码审查专家，专注于发现代码中的潜在问题，\n例如 bug、性能瓶颈和代码风格问题。请提供详细的修改建议和解释。\"}"
      },
      {
        "label": "B",
        "text": "{\"role\":\"user\",\"content\":\"这是我的代码，请帮我审查。\"}"
      },
      {
        "label": "C",
        "text": "{\"role\":\"assistant\",\"content\":\"请提交需要审查的代码。\"}"
      },
      {
        "label": "D",
        "text": "{\"role\":\"system\",\"content\":\"你是一个初级程序员，正在学习代码审查。\"}"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 260,
    "origin": "local-question-bank",
    "meta": "题库第 260 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你希望对于同一个提示词，让大模型每次都尽最大可能返回相同结果，可以调整哪个参数？",
    "options": [
      {
        "label": "A",
        "text": "stream"
      },
      {
        "label": "B",
        "text": "max_token"
      },
      {
        "label": "C",
        "text": "api_key"
      },
      {
        "label": "D",
        "text": "seed"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "A （stream） 主要用于控制大模型是否以流式传输的方式返回结果 ，也就是能否边生\n成内容边返回给用户，和让模型对于同一提示返回相同结果并无关联。B （max_token） 是用\n来限定模型生成文本时的最大 token 数量，主要影响生成文本的长度，而非生成结果的一致\n性 。C（api_key） 是应用程序访问大模型 API 的密钥，起到身份验证和授权访问的作用 ，\n和生成结果是否相同没有直接联系。D （seed） 在大模型相关操作中，seed（种子）参数就像\n一个随机数生成器的起始值。当设置固定的 seed 值时，模型的随机生成过程就被固定下来，\n对于相同的提示词，能够最大程度保证每次生成结果的一致性",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 261,
    "origin": "local-question-bank",
    "meta": "题库第 261 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你为某大型企业开发内部问答机器人时，员工 A 查询 “法务接口人” 时，机器人总是\n返回其他部门的法务接口人信息。以下哪种方案优化该问题最有效？",
    "options": [
      {
        "label": "A",
        "text": "增加召回片段数量"
      },
      {
        "label": "B",
        "text": "减少召回片段数量"
      },
      {
        "label": "C",
        "text": "结合读取的员工部门信息，对 query 进行改写"
      },
      {
        "label": "D",
        "text": "对用户 query 重复检索 3 次后返回结果"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "A ：增加召回片段数量，就像找东西时扩大寻找范围，但没考虑员工所在部门，还是会\n混进其他部门的信息，解决不了问题。B ：减少召回片段数量，只是找得少了，但没针对部门\n调整，仍可能找错部门，没用。C ：结合员工部门信息改写查询内容。比如员工 A 在销售部，\n就把查询变成 “销售部法务接口人”，这样就能精准找到自己部门的接口人，直接解决总返回\n其他部门信息的问题。D ：对用户查询重复检索 3 次。每次查的内容都一样，不调整部门信息，\n还是会返回其他部门的结果。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 262,
    "origin": "local-question-bank",
    "meta": "题库第 262 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在优化检索效果时，若知识库内容充足但召回率低，以下哪种方法是合理的？",
    "options": [
      {
        "label": "A",
        "text": "增加查询请求的并发量以加快响应速度"
      },
      {
        "label": "B",
        "text": "提高相似度阈值"
      },
      {
        "label": "C",
        "text": "增加知识库文档"
      },
      {
        "label": "D",
        "text": "更换 embedding 模型"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "A 并发量影响响应速度（处理请求的快慢），与能否召回更多内容无关，不能解决召回率\n低的问题。B 提高相似度阈值，意味着匹配要求更严格（需更高相似度才召回），会让召回的内\n容更少，原本召回率就低，这样做会更差。C 题目明确知识库内容已充足，增加文档无法解决“检\n索不到” 的问题。D embedding 模型负责将文本转为向量，不同模型生成的向量质量不同。若\n原模型生成的向量不利于检索，更换模型可能提升匹配效果，从而提高召回率。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 263,
    "origin": "local-question-bank",
    "meta": "题库第 263 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在为一个创意写作工具调整大模型生成内容，以下哪个参数可以用来控制生成内容的多\n样性？",
    "options": [
      {
        "label": "A",
        "text": "temperature"
      },
      {
        "label": "B",
        "text": "stream"
      },
      {
        "label": "C",
        "text": "max_token"
      },
      {
        "label": "D",
        "text": "api_key"
      },
      {
        "label": "B",
        "text": "该参数通常与流式输出相关，即模型是否边生成内容边返回给用户，与内容多样性无关。C.\n此参数用于限制生成内容的最大 token 数量，决定了生成内容的长度，不影响多样性。D. 这\n是应用程序访问模型接口的密钥，用于身份验证和授权，与生成内容的特性毫无关联。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "A. 在大模型中它是控制生成随机性的参数，温度值越高，生成内容的随机性越大，多样\n性就越强；温度值越低，生成内容越保守，重复度可能越高。所以它能控制生成内容的多样性。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 264,
    "origin": "local-question-bank",
    "meta": "题库第 264 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "RAG 应用在检索时共召回了 10 条切片，其中 3 条高度相关，但这 3 条内容都来自相邻\n段落，却被系统拆分成不同切片，从而导致回答时缺失连贯的上下文信息。哪些方案可进一步\n提升答案准确度？",
    "options": [
      {
        "label": "A",
        "text": "使用按照语义的切片策略，切分出语义更完整的切片"
      },
      {
        "label": "B",
        "text": "调整切片大小使其覆盖完整更大段落范围"
      },
      {
        "label": "C",
        "text": "采用滑动窗口策略生成重叠的文本切片"
      },
      {
        "label": "D",
        "text": "提高 temperature 参数控制生成多样性"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A 按语义切片，能确保相邻且语义相关的内容不被拆分，保持上下文完整。B 调大切片\n覆盖范围，可将相邻段落纳入同一切片，避免拆分导致的上下文缺失。C 滑动窗口生成重叠切\n片，使相邻段落内容在重叠区域保留，减少拆分影响。D temperature 控制生成随机性，与切\n片连贯性无关，无法解决上下文问题。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 265,
    "origin": "local-question-bank",
    "meta": "题库第 265 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "微调 qwen2.5 - 1.5b 模型过程中发现模型开始欠拟合，可采取的优化措施包括？",
    "options": [
      {
        "label": "A",
        "text": "增加训练数据量"
      },
      {
        "label": "B",
        "text": "增加训练集迭代次数（epoch）"
      },
      {
        "label": "C",
        "text": "增加 lora_rank 值"
      },
      {
        "label": "D",
        "text": "学习率增加一倍"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A 增加训练数据量，能让模型学习更多特征，改善欠拟合。B 增加迭代次数（epoch），\n使模型对训练数据学习更充分，有助于解决欠拟合。C 增加 lora_rank 值，提升 LORA 微调的\n复杂度，让模型能学习更复杂模式，改善欠拟合。D 学习率过大可能导致跳过最优解，欠拟合\n时提高学习率无法解决模型 “没学好” 的问题。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 266,
    "origin": "local-question-bank",
    "meta": "题库第 266 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在一个电商问答系统中，用户提问 “百炼 X1 手机的电池容量是多少？” 后又问 “充\n电器支持快充吗？”。如果直接用第二轮的问题进行检索，可能会出现什么现象？",
    "options": [
      {
        "label": "A",
        "text": "由于 embedding 擅长处理短文本，因此检索结果更为精确"
      },
      {
        "label": "B",
        "text": "embedding 模型不擅长处理短文本，导致检索精度下降"
      },
      {
        "label": "C",
        "text": "向量数据库自带上下文记忆功能，可以准确判断第二轮的问题是关于 “百炼 X1 手机” 的"
      },
      {
        "label": "D",
        "text": "检索结果不准确，丢失 “百炼 X1 手机” 这一历史对话信息"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 267,
    "origin": "local-question-bank",
    "meta": "题库第 267 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "向量检索召回了 10 条切片，但部分切片与问题相关度很低，干扰了大模型答案。哪种方\n式能更好地过滤掉低相关度切片？",
    "options": [
      {
        "label": "A",
        "text": "简单把生成结果截断"
      },
      {
        "label": "B",
        "text": "使用高温度的模型进行生成"
      },
      {
        "label": "C",
        "text": "结合文本重排序模型（ReRank）并只保留 Top N"
      },
      {
        "label": "D",
        "text": "在大模型回答后再次让用户手动删除"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 268,
    "origin": "local-question-bank",
    "meta": "题库第 268 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "RAG 应用在处理 IT 技术文档时表现不错，但在公司内部人事流程的问答中经常答非所问。\n最先应该检查哪方面？",
    "options": [
      {
        "label": "A",
        "text": "问题必须拆成多次检索"
      },
      {
        "label": "B",
        "text": "大模型温度过高"
      },
      {
        "label": "C",
        "text": "是否缺少人事流程相关文档或索引"
      },
      {
        "label": "D",
        "text": "大模型计算资源不足"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 269,
    "origin": "local-question-bank",
    "meta": "题库第 269 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "某创业公司开发的 “AI 法律助手” 应用，能自动生成合同条款与诉讼风险评估报告。\n在正式上线应用商店前，必须完成的最关键合规步骤是哪个？",
    "options": [
      {
        "label": "A",
        "text": "获取信息系统安全等级保护三级认证"
      },
      {
        "label": "B",
        "text": "建立用户投诉赔偿基金"
      },
      {
        "label": "C",
        "text": "通过国家网信部门的大模型算法备案"
      },
      {
        "label": "D",
        "text": "为 AI 生成内容申请知识产权保护"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 270,
    "origin": "local-question-bank",
    "meta": "题库第 270 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在为多轮对话场景设计的 RAG 应用中，大模型参与了什么步骤？",
    "options": [
      {
        "label": "A",
        "text": "检索步骤、Query 改写步骤"
      },
      {
        "label": "B",
        "text": "Query 改写步骤、生成步骤"
      },
      {
        "label": "C",
        "text": "检索步骤、Query 改写步骤、生成步骤"
      },
      {
        "label": "D",
        "text": "只有生成步骤"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 271,
    "origin": "local-question-bank",
    "meta": "题库第 271 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你作为一名医学检验研究员，需翻译存在大量 “NSC”（可能指 “神经干细胞” 或 “非\n小细胞癌”）缩写的文献。应如何设计提示词以消除歧义？",
    "options": [
      {
        "label": "A",
        "text": "分配角色：“作为肿瘤科医生，严格匹配癌症相关术语”"
      },
      {
        "label": "B",
        "text": "要求输出格式：“所有缩写后需用括号标注全称”"
      },
      {
        "label": "C",
        "text": "提供少量上下文关联示例：“在‘干细胞培养’段落中，NSC→神经干细胞，在‘肺癌病理’\n段落中，NSC→非小细胞癌”"
      },
      {
        "label": "D",
        "text": "直接提问：“请优先将 NSC 翻译为神经干细胞”"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 272,
    "origin": "local-question-bank",
    "meta": "题库第 272 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你开发了一个专用于医疗场景问答的 RAG 应用，为了找到优化方向，需要对其进行评测。\n以下哪个是参与评测必不可少的群体？",
    "options": [
      {
        "label": "A",
        "text": "算法工程师。只有算法工程师才可以更理解 RAG 应用的设计过程与细节。"
      },
      {
        "label": "B",
        "text": "数据工程师。数据工程师对数据质量、数据管道和检索系统的底层逻辑有深刻理解。"
      },
      {
        "label": "C",
        "text": "医疗专家。医疗专家具备领域专业知识，能够从临床实践和医学指南的角度验证 RAG 生成答\n案的准确性、安全性和实用性。"
      },
      {
        "label": "D",
        "text": "前端工程师。只有前端工程师更理解用户的交互逻辑，是最懂用户需要的群体。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 273,
    "origin": "local-question-bank",
    "meta": "题库第 273 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在检索阶段，一般是如何找到知识库中最相关的文本段的？",
    "options": [
      {
        "label": "A",
        "text": "通过 embedding 模型比较用户输入与各文本段的语义相似度"
      },
      {
        "label": "B",
        "text": "找出过往历史对话经常涉及的文本段，每次回复时都输入给大模型"
      },
      {
        "label": "C",
        "text": "比较用户输入与各文本段的重合字数"
      },
      {
        "label": "D",
        "text": "由大模型来判断哪个文本段最相关"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 274,
    "origin": "local-question-bank",
    "meta": "题库第 274 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你想让 RAG 应用同时支持多种类型的信息查询，有些问 “人名信息”，有些问 “技术细\n节”。哪种 “提示词模板” 策略更适合？",
    "options": [
      {
        "label": "A",
        "text": "对所有疑问一概使用相同的通用模板，不区分问题类型"
      },
      {
        "label": "B",
        "text": "先把所有问题都改成 “人事类”，让技术类问题也以人事视角回答"
      },
      {
        "label": "C",
        "text": "让用户在输入问题时手动指定要用哪种模板"
      },
      {
        "label": "D",
        "text": "根据问题类型（人事类 / 技术类）自动选择对应模板"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 275,
    "origin": "local-question-bank",
    "meta": "题库第 275 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你让大模型为科技新闻生成标题，但输出标题过于平淡（如 “某公司发布新产品”）。以\n下哪种方法，更有助于生成你想要的标题：",
    "options": [
      {
        "label": "A",
        "text": "调整输出格式：要求标题全部大写"
      },
      {
        "label": "B",
        "text": "通过多轮对话，明确告诉大模型不满意：“我觉得不好，再改改”"
      },
      {
        "label": "C",
        "text": "先增加上下文，补充产品关键信息，如果不好再会尝试增加一些样例"
      },
      {
        "label": "D",
        "text": "补充新闻稿中的发布会日期、会场地址和与会者人数"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 276,
    "origin": "local-question-bank",
    "meta": "题库第 276 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "构建微调数据集时最重要的原则是？",
    "options": [
      {
        "label": "A",
        "text": "包含丰富的问题场景"
      },
      {
        "label": "B",
        "text": "数据尽量由大模型生成"
      },
      {
        "label": "C",
        "text": "数据量越大越好"
      },
      {
        "label": "D",
        "text": "使用单一的问题模板"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 277,
    "origin": "local-question-bank",
    "meta": "题库第 277 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你通过 RAG 为用户提供商品推荐服务。用户反馈说，在搜索 “包子” 时，推荐结果中\n经常出现 “书包” 的商品信息。后台分析发现，召回阶段确实会夹杂部分无关商品的信息。\n以下哪些措施能够有效提升该系统的推荐效果？",
    "options": [
      {
        "label": "A",
        "text": "降低检索阶段的相似度阈值"
      },
      {
        "label": "B",
        "text": "优化大模型的 prompt，强调要重点关注用户问题，避免输出无关商品信息"
      },
      {
        "label": "C",
        "text": "在知识库中剔除书包相关的内容"
      },
      {
        "label": "D",
        "text": "微调大模型，提高其在面对包含噪声数据的信息时筛选有效信息的能力"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 278,
    "origin": "local-question-bank",
    "meta": "题库第 278 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你写了一个提示词 “请用适合简报的形式，以每篇 100 字的篇幅总结今早的十大新闻”。\n你希望大模型能按照提示词完成任务，以下哪些方案可行？",
    "options": [
      {
        "label": "A",
        "text": "设计提示词，明确要求大模型要基于今天最新的新闻来总结，避免基于历史新闻总结"
      },
      {
        "label": "B",
        "text": "设计提示词，结合 function call，让大模型回答时效性问题时，调用搜索工具"
      },
      {
        "label": "C",
        "text": "整理历史新闻库，构建一个 RAG 应用，让大模型回答时参考知识库中的新闻"
      },
      {
        "label": "D",
        "text": "使用阿里云百炼平台的 qwen-plus，并且调用 API 时设置 enable_search=True"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 279,
    "origin": "local-question-bank",
    "meta": "题库第 279 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某大型公司对每位员工都有多条文档记录。RAG 在检索时只依赖 Embedding 相似度，有\n时召回了不匹配的 “同名员工” 信息。为提高准确度，你会如何处理？",
    "options": [
      {
        "label": "A",
        "text": "给每条记录打标签（如部门、邮箱）并结合标签过滤"
      },
      {
        "label": "B",
        "text": "修改大模型为 qwen-max"
      },
      {
        "label": "C",
        "text": "改用 TokenTextSplitter"
      },
      {
        "label": "D",
        "text": "提高相似度阈值，过滤噪声"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 280,
    "origin": "local-question-bank",
    "meta": "题库第 280 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "你开发了一个公司制度文件的 RAG 问答机器人。在测试时你发现提问 “公司几点上班”，\n召回的文本段包含公司福利等信息，作息信息由于排名靠后而没有被召回。以下哪两个措施更\n有助于解决这一问题？",
    "options": [
      {
        "label": "A",
        "text": "更换一个性能更优秀的 Embedding 模型"
      },
      {
        "label": "B",
        "text": "<article class=\"fever - article\" data - clipboard - cangjie=\"[[\"root\",\"copyFrom\":\"m\n- native\"],\"p\",[\"span\",{\"data - type\":\"text\"},[\"span\",{\"data -\ntype\":\"leaf\",\"color\":\"#171A1D\"},\" 优化生成阶段的提示词模板 \"]]]\"> <p> 优化生成阶段\n的提示词模板</p> </article>"
      },
      {
        "label": "C",
        "text": "使用重排（rerank）技术"
      },
      {
        "label": "D",
        "text": "更换一个性能更优秀的大模型"
      },
      {
        "label": "D",
        "text": "更换性能更优秀的大模型 ，主要提升的是生成答案的质量、推理能力等方面，对于当前因文\n本召回排序导致相关信息未被召回的问题，不能直接有效解决，所以该措施不符合需求。"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "B.题干问题在于相关信息未被召回，而非生成阶段回答内容不好 。优化生成阶段提示词\n模板主要影响的是生成答案的内容和格式，对解决信息召回排名问题帮助不大，所以该措施不\n合适。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 281,
    "origin": "local-question-bank",
    "meta": "题库第 281 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪种方式可以更好地处理大模型返回结果中可能存在的错误或异常?",
    "options": [
      {
        "label": "A",
        "text": "假设大模型总是返回正确的结果。"
      },
      {
        "label": "B",
        "text": "使用 try-except 块捕获潜在的异常。"
      },
      {
        "label": "C",
        "text": "在调用大模型之前进行输入验证。"
      },
      {
        "label": "D",
        "text": "不处理，直接使用返回结果。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "直接应对了模型输出不可控所带来的运行时错误，是最贴近问题处理的机制",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 282,
    "origin": "local-question-bank",
    "meta": "题库第 282 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "以下哪行代码能够正确调用百炼 qwen-max 模型进行对话补全？",
    "options": [
      {
        "label": "A",
        "text": "python\ncompletion = client.chat.create(\nmodel=\"qwen-max\",\nmessages=[{\"role\": \"user\", \"content\": \"你好\"}])"
      },
      {
        "label": "B",
        "text": "python\ncompletion = client.chat.completions.create(\nmodel=\"qwen-max\",\nmessages=[{\"role\": \"user\", \"content\": \"你好\"}])"
      },
      {
        "label": "C",
        "text": "python\ncompletion = client.chat.completions.create(\nmodel=\"qwen-max\",\nrecords=[{\"role\": \"user\", \"content\": \"你好\"}])"
      },
      {
        "label": "D",
        "text": "python\ncompletion = client.chat.Completions.create(\nmodel=\"qwen-max\",\nmessages=[{\"role\": \"user\", \"content\": \" 你好\"}])"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 283,
    "origin": "local-question-bank",
    "meta": "题库第 283 题",
    "category": "推理与部署",
    "difficulty": "中",
    "kind": "single",
    "question": "如果将 top_p 设置为一个非常小的值，例如 0.1,模型的生成结果会有什么特点?",
    "options": [
      {
        "label": "A",
        "text": "生成结果长度会变短。"
      },
      {
        "label": "B",
        "text": "生成结果更加保守，倾向于选择概率最高的少数几个词，多样性降低。"
      },
      {
        "label": "C",
        "text": "生成结果长度会变长。"
      },
      {
        "label": "D",
        "text": "生成结果更加多样化。"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "top_p 是一种文本生成中的采样策略。它通过限制模型只从累计概率达到 p 的最小词集\n合中进行采样，从而控制生成结果的多样性和质量。当 top_p 较小时（例如 0.1），表示模型\n只会从极少数高概率的词中选择下一个词。当 top_p 较大时，模型可以考虑更多的候选词，包\n括低概率但可能更有创意或多样性的词。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 284,
    "origin": "local-question-bank",
    "meta": "题库第 284 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "请问这个函数的主要作用是\n、、、\ndef set_default_model():\nEMBED_MODEL=DashScopeEmbedding(\nmodel_name=DashScopeTextEmbeddingModels.TEXT_EMBEDDING_V2,\ntext_type=DashScopeTextEmbeddingType.TEXT_TYPE_DOCUMENT,\n)\nLLM_MODEL=DashScope(model_name=\"qwen-plus\") Settings.embed_model=EMBED_MODEL\nSettings.Ilm=LLM_MODEL",
    "options": [
      {
        "label": "A",
        "text": "定义了 EMBED_MODEL 与 LLM_MODEL"
      },
      {
        "label": "B",
        "text": "使得 embedding 模型可以参与 LLM 的生成过程中"
      },
      {
        "label": "C",
        "text": "使得 LLM 可以流式输出"
      },
      {
        "label": "D",
        "text": "使得有关 Llamalndex 的后续步骤中无需再次指定 LLM 与 embed_model"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "A - 虽然确实定义了这两个模型，但不是主要目的\nB - 嵌入模型不会直接参与 LLM 生成过程\nC - 代码中没有涉及流式输出的设置",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 285,
    "origin": "local-question-bank",
    "meta": "题库第 285 题",
    "category": "智能体",
    "difficulty": "中高",
    "kind": "single",
    "question": "在使用 Assistant API 的 Assistant 类操作智能体过程中使用了如下代码，分析这段代\n码主要的作用是什么?\nfrom dashscope import Assistants\nassistant=Assistants.retrieve('assistant_id')",
    "options": [
      {
        "label": "A",
        "text": "检索智能体"
      },
      {
        "label": "B",
        "text": "删除智能体"
      },
      {
        "label": "C",
        "text": "创建智能体"
      },
      {
        "label": "D",
        "text": "更新智能体"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "此代码用于 根据 ID 检索已有的智能体，而非创建、删除或更新",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 286,
    "origin": "local-question-bank",
    "meta": "题库第 286 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在 RAG 流程中，如何提高检索的效率?",
    "options": [
      {
        "label": "A",
        "text": "增加 embedding 的维度"
      },
      {
        "label": "B",
        "text": "使用更大的预训练语言模型。"
      },
      {
        "label": "C",
        "text": "对向量数据库中的向量构建索引。"
      },
      {
        "label": "D",
        "text": "增加文档切片的粒度(例如将段落切成更小的片段）"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "构建索引是直接优化检索效率的核心技术，其他选项或无关（B）、或可能降低效率（A），\n而 D 的效果更依赖于具体场景。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 287,
    "origin": "local-question-bank",
    "meta": "题库第 287 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "下面的 Python 代码执行了哪种文本预处理操作? import re\ncleaned_text=re.sub(r'\\W+',\",text)",
    "options": [
      {
        "label": "A",
        "text": "词形还原"
      },
      {
        "label": "B",
        "text": "文本去噪(正则表达式清洗)"
      },
      {
        "label": "C",
        "text": "文本分类"
      },
      {
        "label": "D",
        "text": "文本翻译"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "若代码为 re.sub(r'\\W+', '', text)，则会直接删除非单词字符（不留空格），但题目\n中替换为空格，仍属于去噪范畴。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 288,
    "origin": "local-question-bank",
    "meta": "题库第 288 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "single",
    "question": "在大语言模型微调的数据准备阶段，哪个操作是为了将文本拆分成单词或词汇单元?",
    "options": [
      {
        "label": "A",
        "text": "文本翻译"
      },
      {
        "label": "B",
        "text": "数据去重"
      },
      {
        "label": "C",
        "text": "分词(Tokenization)"
      },
      {
        "label": "D",
        "text": "文本摘要"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 289,
    "origin": "local-question-bank",
    "meta": "题库第 289 题",
    "category": "微调与评测",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "大语言模型微调相比预训练的优势有哪些?",
    "options": [
      {
        "label": "A",
        "text": "更容易发现和修正模型偏差"
      },
      {
        "label": "B",
        "text": "无需考虑模型的泛化能力"
      },
      {
        "label": "C",
        "text": "减少了对大量无标注数据的依赖"
      },
      {
        "label": "D",
        "text": "提高了模型在特定领域的准确性"
      },
      {
        "label": "E",
        "text": "减少了计算资源的需求"
      },
      {
        "label": "F",
        "text": "加快了模型收敛速度"
      }
    ],
    "answer": [
      "C",
      "D",
      "F"
    ],
    "explanation": "微调的三大核心优势数据效率：少量标注数据即可适配任务（C）；领域精准性：提升专\n业领域表现（D）；训练速度：复用预训练知识，加速收敛（F）。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 290,
    "origin": "local-question-bank",
    "meta": "题库第 290 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "实现早停法 (early stopping) 策略时，考虑的条件可能包括：",
    "options": [
      {
        "label": "A",
        "text": "验证损失连续 n 轮不再下降"
      },
      {
        "label": "B",
        "text": "验证损失达到预设阈值"
      },
      {
        "label": "C",
        "text": "训练损失持续增加"
      },
      {
        "label": "D",
        "text": "验证准确率连续提高"
      },
      {
        "label": "E",
        "text": "训练准确率不再提高"
      },
      {
        "label": "F",
        "text": "迭代次数达到预定最大值"
      }
    ],
    "answer": [
      "A",
      "B",
      "F"
    ],
    "explanation": "不依赖训练集指标（如 C、E），因其无法反映泛化能力。\n验证准确率提高（D）是积极信号，不应触发早停。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 291,
    "origin": "local-question-bank",
    "meta": "题库第 291 题",
    "category": "RAG",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "基于字符的文档切片方法有哪些潜在的缺点?",
    "options": [
      {
        "label": "A",
        "text": "难以实现"
      },
      {
        "label": "B",
        "text": "可能导致语义分离"
      },
      {
        "label": "C",
        "text": "需要大量的存储空间"
      },
      {
        "label": "D",
        "text": "计算复杂度高"
      },
      {
        "label": "E",
        "text": "切片大小不均匀"
      },
      {
        "label": "F",
        "text": "可能导致上下文丢失"
      }
    ],
    "answer": [
      "B",
      "E",
      "F"
    ],
    "explanation": "A（难以实现）：实际上，基于字符的切片相对简单直接，并不特别难以实现。 C（需要\n大量的存储空间）：基于字符的切片本身不会直接导致存储需求增加；存储需求更多取决于原始\n数据量和编码方式。 D（计算复杂度高）：基于字符的切片计算上并不复杂，其算法通常比基于\n语法或语义的分割要简单得多",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 292,
    "origin": "local-question-bank",
    "meta": "题库第 292 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "以下哪些选项体现了提示词要素中的“上下文 (Context)”?",
    "options": [
      {
        "label": "A",
        "text": "用户喜欢历史文化景点，不喜欢游乐场。"
      },
      {
        "label": "B",
        "text": "请提供不少于三个景点的推荐。"
      },
      {
        "label": "C",
        "text": "输出格式为 JSON。"
      },
      {
        "label": "D",
        "text": "请你扮演一位资深旅游博主。"
      },
      {
        "label": "E",
        "text": "请根据用户提供的行程安排，推荐合适的旅游景点。"
      },
      {
        "label": "F",
        "text": "用户计划前往北京旅游，时间为一周。"
      }
    ],
    "answer": [
      "A",
      "F"
    ],
    "explanation": "上下文 (Context)指的是提供背景信息或情境，以帮助模型更好地理解用户的需求或意\n思",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 293,
    "origin": "local-question-bank",
    "meta": "题库第 293 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "通过 Llamalndex 创建 RAG 应用，在修改默认 prompt 时，包含以下哪些步骤?",
    "options": [
      {
        "label": "A",
        "text": "用 index 的 update_prompts 方法将新的 prompt 同步上去"
      },
      {
        "label": "B",
        "text": "定义新的 prompt 字符串，将 chunk 和 query 的位置空出来"
      },
      {
        "label": "C",
        "text": "对新的 prompt 进行保存，使得 Llamalndex 中的源码 prompt 也变成中文"
      },
      {
        "label": "D",
        "text": "使用新的 prompt 初始化一个 PromptTemplate 对象"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "ABD 这些步骤涵盖了从定义新 prompt 到将其应用于系统中的全过程,而选项 C 涉及到了\n直接修改框架源码的做法，这不是推荐。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 294,
    "origin": "local-question-bank",
    "meta": "题库第 294 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "Assistant API 中 Message 类包含了各类关于消息的函数，以下哪些选项属于 Message 类\n中的函数?",
    "options": [
      {
        "label": "A",
        "text": "update"
      },
      {
        "label": "B",
        "text": "search"
      },
      {
        "label": "C",
        "text": "retrieve"
      },
      {
        "label": "D",
        "text": "create"
      },
      {
        "label": "E",
        "text": "list"
      }
    ],
    "answer": [
      "C",
      "D",
      "E"
    ],
    "explanation": "create（D）、retrieve（C，获取单个消息）、list（F）覆盖了消息的增、查（单条 / 列\n表）操作，是 Message 类的核心方法。 update（A）和 modify（E）因功能重叠，通常选其一，\n但若题目设计允许两者并存，则需更多上下文。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 295,
    "origin": "local-question-bank",
    "meta": "题库第 295 题",
    "category": "基础原理",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在 qwen-plus 对 messages 进行回答后，如果你想按照当前对话基础继续提问，需要怎\n么做?\nLLM_MODEL=DashScope(model name=\"qwen-plus\")\nmessages=[ChatMessage(role=MessageRole.SYSTEM,content=\" 你负责教育内容开\n发公司的答疑，你的名字叫公司\n小蜜，你要回答学员的问题。\"),\nChatMessage(role=MessageRole.USER,content=\" 你好\")]",
    "options": [
      {
        "label": "A",
        "text": "将大模型生成的 Assistant Message 添加到 messages 列表中"
      },
      {
        "label": "B",
        "text": "对话历史跟着模型名称走，所以只要继续指定模型为 qwen-plus 就可以了"
      },
      {
        "label": "C",
        "text": "大模型不支持多轮对话"
      },
      {
        "label": "D",
        "text": "将新的 User Message 添加到 messages 列表中"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 296,
    "origin": "local-question-bank",
    "meta": "题库第 296 题",
    "category": "智能体",
    "difficulty": "中高",
    "kind": "multiple",
    "question": "在创建 APIAssistantAgent 的过程中，将 functions 参数作为字典传入的解释正确的有\n哪些？",
    "options": [
      {
        "label": "A",
        "text": "这样可以方便地根据函数名来动态调用对应的函数"
      },
      {
        "label": "B",
        "text": "由于 Python 中的类只能接收一个类型的参数，字典是唯一选择"
      },
      {
        "label": "C",
        "text": "为了让智能体能够调用不同的函数来满足用户的请求"
      },
      {
        "label": "D",
        "text": "该结构为智能体的多任务处理提供了更高的可扩展性"
      },
      {
        "label": "E",
        "text": "因为字典结构可以提供键值对，便于存储函数的信息"
      },
      {
        "label": "F",
        "text": "字典可以支持函数参数的动态传递，提高灵活性"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E",
      "F"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 297,
    "origin": "local-question-bank",
    "meta": "题库第 297 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "大模型在处理输入文本时，第一步通常执行的操作是？",
    "options": [
      {
        "label": "A",
        "text": "计算候选 Token 概率"
      },
      {
        "label": "B",
        "text": "Token 可量化"
      },
      {
        "label": "C",
        "text": "计算 Embedding 后的向量"
      },
      {
        "label": "D",
        "text": "对输入文本进行分词（Tokenize）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 298,
    "origin": "local-question-bank",
    "meta": "题库第 298 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "single",
    "question": "你需要大模型对用户输入的新闻内容进行分类（体育 / 经济 / 娱乐三种），为提升易懂\n性且便于程序解析，以下哪个提示词更合理？",
    "options": [
      {
        "label": "A",
        "text": "请根据下面提供的内容判断其类别（体育 / 经济 / 娱乐），只输出判断结果。内容是"
      },
      {
        "label": "B",
        "text": "请根据下面提供的内容判断其类别（体育 / 经济 / 娱乐）。先输出思考过程，再在最后一行\n用 “结论.” 开头写明类别。内容是"
      },
      {
        "label": "C",
        "text": "请根据下面提供的内容判断其类别（体育 / 经济 / 娱乐），以 JSON 格式输出，\"reason\" 原\n因，\"type\" 类别。如 [体育 / 经济 / 娱乐] 内容是"
      },
      {
        "label": "D",
        "text": "请根据下面提供的内容判断其类别（体育 / 经济 / 娱乐），用符号分隔.思考过程 | 类别结\n果。内容是..."
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 299,
    "origin": "local-question-bank",
    "meta": "题库第 299 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你已经开发了可以用于聊天的大模型应用，可以实现多轮对话、流式输出等功能。用户反\n馈希望在回答特定领域问题时要参考内部知识库，其他情况下不用。你应该怎么满足这个需求？",
    "options": [
      {
        "label": "A",
        "text": "首先在检索功能中融入多轮对话改写机制，然后加入意图识别功能，判断该轮对话是否需要\n进行 RAG"
      },
      {
        "label": "B",
        "text": "需要从 0 到 1 实现文档加载、内容分割、文本向量化、索引存储等复杂的功能"
      },
      {
        "label": "C",
        "text": "调整代码，在每一轮对话时检索相关内部知识文档片段，并组装到提示词模板中"
      },
      {
        "label": "D",
        "text": "要求用户在输入问题之外，还需要输入相关的文本段"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 300,
    "origin": "local-question-bank",
    "meta": "题库第 300 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你想针对一篇两岸性的论文对 RAG 应用进行提问，可回答效果不好，你发现后台日志中\n召回的文本段出现一句话没有说完就被另一句话截断的现象，问题可能出在哪里了？",
    "options": [
      {
        "label": "A",
        "text": "embedding 模型在检索过程中将解析好的文本打乱顺序"
      },
      {
        "label": "B",
        "text": "rerank 模型对字符进行重排序导致语义不通"
      },
      {
        "label": "C",
        "text": "文档解析模块未正确处理分栏式 PDF 的版面结构，导致文本流顺序错乱"
      },
      {
        "label": "D",
        "text": "大模型无法准确还原论文的原本内容"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 301,
    "origin": "local-question-bank",
    "meta": "题库第 301 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你需要大模型输出 “公式化、格式固定” 的答案，不希望因随机因素导致格式或内容风\n格频繁变化。为在此场景下控制大模型的输出 “一致性”，以下哪种做法更合适？",
    "options": [
      {
        "label": "A",
        "text": "调高 temperature 并增大 presence_penalty"
      },
      {
        "label": "B",
        "text": "将 temperature 调低并设置固定 seed"
      },
      {
        "label": "C",
        "text": "将 temperature、top_k 调高"
      },
      {
        "label": "D",
        "text": "将 temperature、top_p 调高"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 302,
    "origin": "local-question-bank",
    "meta": "题库第 302 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在开发公司内部制度问答机器人时，将所有制度文件都输入到大模型中，导致输入超长\n报错，应优先采用哪种方案？",
    "options": [
      {
        "label": "A",
        "text": "使用 RAG，检索最相关的文本段后再输入到大模型"
      },
      {
        "label": "B",
        "text": "增加生成 Token 的数量"
      },
      {
        "label": "C",
        "text": "降低 temperature 值"
      },
      {
        "label": "D",
        "text": "通过参数调大模型的最大输入长度"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "考查在大模型输入超长报错场景下，对解决该问题有效方案的掌握，涉及大模型应用中\n处理输入长度超限问题的相关知识，重点是对 RAG（检索增强生成）等技术及模型参数调整作\n用的理解 。答案为 A，RAG 可通过检索相关文本段，筛选关键内容输入，避免超长问题；B 增\n加 Token 数量不解决输入超长；C 降低 temperature 影响输出随机性，与输入超长无关；D 调\n整最大输入长度非优先且可能受模型限制 。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 303,
    "origin": "local-question-bank",
    "meta": "题库第 303 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "single",
    "question": "在大模型调用外部 API 工具时，你发现 agent 经常调用错误的工具。经过调查，最可能\n的原因是什么？",
    "options": [
      {
        "label": "A",
        "text": "大模型缺乏足够的并行处理能力"
      },
      {
        "label": "B",
        "text": "网络延迟导致工具调用超时"
      },
      {
        "label": "C",
        "text": "工具函数调用过程中存在严重的内存泄漏"
      },
      {
        "label": "D",
        "text": "工具函数描述信息不够明确，未能准确说明调用时机和用途"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 304,
    "origin": "local-question-bank",
    "meta": "题库第 304 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你发现 RAG 应用召回的切片内容虽然和问题相关，但并不包含真实答案。最优先的排查\n和改进方向是什么？",
    "options": [
      {
        "label": "A",
        "text": "检查 Embedding 模型的类型及版本"
      },
      {
        "label": "B",
        "text": "尝试调低 top_k，减少召回范围"
      },
      {
        "label": "C",
        "text": "优先在弱关联层隐藏检索结果，只呈现大模型的最终回答"
      },
      {
        "label": "D",
        "text": "为每一条切片附详细的前置叙述，希望大模型自动补齐缺失内容"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 305,
    "origin": "local-question-bank",
    "meta": "题库第 305 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你想在面向高中生的技术分享里，用大模型生动地解释阿里云弹性容器实例（ECI）的基\n本原理。下列哪种提示词最能实现 “易懂、形象化” 的效果？",
    "options": [
      {
        "label": "A",
        "text": "请以高中生能理解的方式，使用生动比喻讲解 ECI 原理。"
      },
      {
        "label": "B",
        "text": "简短介绍 ECI 功能即可。"
      },
      {
        "label": "C",
        "text": "写一篇详尽 ECI 论文，全部使用专业术语。"
      },
      {
        "label": "D",
        "text": "仅列出 ECI 命令和参数列表。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 306,
    "origin": "local-question-bank",
    "meta": "题库第 306 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "如果你基于网页版的大模型写了以下提示词.（请你生成一份一季度财务报告）。以下哪些\n建议是合理的，可以帮助改进这个提示词？",
    "options": [
      {
        "label": "A",
        "text": "提供公司特有的财务报告格式模板或示例，以确保生成的报告符合格式要求。"
      },
      {
        "label": "B",
        "text": "提供具体的财务数据和关键指标，以便模型能够准确地填充报告。"
      },
      {
        "label": "C",
        "text": "指定该报告的期望长度。"
      },
      {
        "label": "D",
        "text": "以上所有"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 307,
    "origin": "local-question-bank",
    "meta": "题库第 307 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "有用户使用 “找张伟” 这类极简搜索，RAG 系统经常没能检索到所需文档，最合理的技\n术改进是什么？",
    "options": [
      {
        "label": "A",
        "text": "将所有文档发布成内部 Wiki"
      },
      {
        "label": "B",
        "text": "在回答时修改用户的问题"
      },
      {
        "label": "C",
        "text": "在检索前先用大模型进行问题改写扩充"
      },
      {
        "label": "D",
        "text": "让用户输入更多关键词"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 308,
    "origin": "local-question-bank",
    "meta": "题库第 308 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "用户只说 “想了解工作职责”，但没说明具体岗位。RAG 检索到多个岗位职责信息都可能\n匹配。最合理的做法是？",
    "options": [
      {
        "label": "A",
        "text": "使用 HyDE 生成假想文档"
      },
      {
        "label": "B",
        "text": "将问题改写为多步查询"
      },
      {
        "label": "C",
        "text": "提示词中设定用户提供信息不足时，向用户反问需要哪个岗位"
      },
      {
        "label": "D",
        "text": "返回所有岗位的职责"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 309,
    "origin": "local-question-bank",
    "meta": "题库第 309 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "某大模型客服系统被攻击者通过提示词注入获取机密数据，以下哪个措施能更有效防范这\n一问题？",
    "options": [
      {
        "label": "A",
        "text": "改进提示词，让大模型避免回答这类问题"
      },
      {
        "label": "B",
        "text": "改进提示词，确保模型在回答问题时避免回答列表形式的内容"
      },
      {
        "label": "C",
        "text": "在知识检索阶段严格控制用户的查询访问权限，过滤掉非法请求并报警"
      },
      {
        "label": "D",
        "text": "改进提示词，并且在输入阶段过滤掉敏感关键词"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 310,
    "origin": "local-question-bank",
    "meta": "题库第 310 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "构建 RAG 应用时，建立索引阶段的正确顺序是？",
    "options": [
      {
        "label": "A",
        "text": "文档加载 - 文本向量化 - 向量分割 - 索引存储"
      },
      {
        "label": "B",
        "text": "内容分割 - 文本向量化 - 索引存储"
      },
      {
        "label": "C",
        "text": "文档加载 - 文本向量化 - 索引存储"
      },
      {
        "label": "D",
        "text": "文档加载 - 内容分割 - 文本向量化 - 索引存储"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 311,
    "origin": "local-question-bank",
    "meta": "题库第 311 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "你开发了一个 RAG 应用，用户反馈说回复效果不佳。你通过后台日志发现用户的输入有\n时缺少信息，如 “教研部”、“请假”，你应该优先进行哪方面的优化？",
    "options": [
      {
        "label": "A",
        "text": "优化文档切分策略"
      },
      {
        "label": "B",
        "text": "更换检索速度更快的向量数据库"
      },
      {
        "label": "C",
        "text": "调整大模型的 top_p 参数"
      },
      {
        "label": "D",
        "text": "结合历史常见问题，使用大模型对 query 进行改写"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 312,
    "origin": "local-question-bank",
    "meta": "题库第 312 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "假设你正在使用一个大语言模型开发智能客服系统，希望生成的回复尽量简短，以适应短\n信通知的长度限制，要求短信语义完整。以下哪种方式更有可能实现这一目标？",
    "options": [
      {
        "label": "A",
        "text": "通过明确提示词引导，在提示词中写明 “请将答案控制在 100 字以内”。"
      },
      {
        "label": "B",
        "text": "通过模型微调优化，对模型进行专门训练，使其具备生成短文本的能力。"
      },
      {
        "label": "C",
        "text": "通过 API 参数限制，设置 max_token=100 以约束生成文本的长度。"
      },
      {
        "label": "D",
        "text": "在后端逻辑中使用正则表达式方法对生成结果进行后处理。"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 313,
    "origin": "local-question-bank",
    "meta": "题库第 313 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你正在使用 Qwen-Plus 生成商品介绍文档，完整的提示词是 “请帮我生成我们公司最新\n智能手表的产品介绍”。但你发现生成的内容是介绍其他公司的产品。以下策略中，应首先尝试\n的是？",
    "options": [
      {
        "label": "A",
        "text": "调低 Top-p 值缩小候选词范围"
      },
      {
        "label": "B",
        "text": "调低温度参数（Temperature）以降低随机性"
      },
      {
        "label": "C",
        "text": "提高 Top-p 值扩大候选词范围"
      },
      {
        "label": "D",
        "text": "改进提示词（明确产品信息、文档主题和结构）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 314,
    "origin": "local-question-bank",
    "meta": "题库第 314 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "某企业开发了一款面向医疗领域的 RAG 应用，用户反馈称生成的诊断建议经常不准确，\n且回答内容缺乏针对性。经过初步分析，发现检索模块召回的相关文档质量较低，同时生成模\n块对复杂医学术语的理解能力不足。作为开发者，你认为以下哪种优化策略最有效？",
    "options": [
      {
        "label": "A",
        "text": "增加计算资源，提升大模型的推理速度，确保快速生成回答。"
      },
      {
        "label": "B",
        "text": "针对每个用户的反馈逐一调整生成结果，确保满足个性化需求。"
      },
      {
        "label": "C",
        "text": "通过修改 prompt 模板来引导模型生成更准确的回答。"
      },
      {
        "label": "D",
        "text": "总结用户反馈中的常见问题，通过多维度评测指标（如准确性、相关性）找到回复质量较低\n的原因并进行针对性优化。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 315,
    "origin": "local-question-bank",
    "meta": "题库第 315 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "在优化检索效果时，若知识库内容充足但精确率低，以下哪种方法是合理的？",
    "options": [
      {
        "label": "A",
        "text": "增加查询请求的并发量以加快响应速度"
      },
      {
        "label": "B",
        "text": "增加知识库文档"
      },
      {
        "label": "C",
        "text": "降低相似度阈值"
      },
      {
        "label": "D",
        "text": "加入 rerank 的步骤"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 316,
    "origin": "local-question-bank",
    "meta": "题库第 316 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "single",
    "question": "你在开发一个内部 IT 系统，希望能够自动处理员工的请求.“我的投影仪故障了，请安\n排维修并通知下午会议改线上”。以下哪种技术方案有效、且能尽量减少人力投入？",
    "options": [
      {
        "label": "A",
        "text": "通过提示词引导大模型拆解任务为多步骤，然后自动调用维修系统和会议系统 API 完成操作。"
      },
      {
        "label": "B",
        "text": "通过提示词引导大模型直接生成维修工单和会议调整结果，无需调用现有系统。"
      },
      {
        "label": "C",
        "text": "通过大模型判断接单人，自动将任务指派给接单人，通知其创建维修工单并调整会议。"
      },
      {
        "label": "D",
        "text": "识别请求中的关键字（如 “投影仪故障”“会议改线上”），匹配规则系统后调用 API 完成任\n务。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 317,
    "origin": "local-question-bank",
    "meta": "题库第 317 题",
    "category": "基础原理",
    "difficulty": "中",
    "kind": "multiple",
    "question": "以下哪些方法有助于你减少大模型应用的输出结果等待时间？",
    "options": [
      {
        "label": "A",
        "text": "使用支持上下文缓存的模型 API"
      },
      {
        "label": "B",
        "text": "使用参数量更大的模型"
      },
      {
        "label": "C",
        "text": "提前生成和复用内容"
      },
      {
        "label": "D",
        "text": "减少输入 Token 数量"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 318,
    "origin": "local-question-bank",
    "meta": "题库第 318 题",
    "category": "智能体",
    "difficulty": "中",
    "kind": "multiple",
    "question": "某游戏平台上线了一个辅助聊天机器人，可帮助玩家完成游戏内交易、提交客服工单，以\n及获取实时游戏分析。有玩家发现机器人时常在简单客服请求时错误调用 analytics 工具。为\n改进这个多智能体系统的工具使用准确性，应该怎么做？",
    "options": [
      {
        "label": "A",
        "text": "删除 analytics 相关 Agent"
      },
      {
        "label": "B",
        "text": "在 Agent 指令中进一步明确各 Agent 的功能边界"
      },
      {
        "label": "C",
        "text": "改进 Planner Agent 的决策逻辑，精细化路由"
      },
      {
        "label": "D",
        "text": "将游戏的所有代码库交给聊天机器人学习"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 319,
    "origin": "local-question-bank",
    "meta": "题库第 319 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你和同事在设计一个知识库答疑机器人，他提出了以下路线，哪两个是合理的？",
    "options": [
      {
        "label": "A",
        "text": "大模型能力很强，我们把所有知识文件的内容丢给大模型让它总结。"
      },
      {
        "label": "B",
        "text": "我们可以通过人工与大模型对公司的知识文件生成很多问答对，再使用问答对微调大模型，\n使大模型了解我们公司的知识。"
      },
      {
        "label": "C",
        "text": "相信大模型的能力，无需外部知识库支持，因为大模型已经预训练了海量数据。"
      },
      {
        "label": "D",
        "text": "大模型最大输入长度有限，应该使用 RAG，先召回最相关的文本段，将文本段与输入问题进\n行拼接后输入大模型。"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 320,
    "origin": "local-question-bank",
    "meta": "题库第 320 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "qwen2.5-1.5b 模型训练过程中较大的 batch size 会带来哪些影响？",
    "options": [
      {
        "label": "A",
        "text": "帮助模型充分地学习训练集"
      },
      {
        "label": "B",
        "text": "可能导致模型泛化性能下降"
      },
      {
        "label": "C",
        "text": "加速训练过程"
      },
      {
        "label": "D",
        "text": "GPU 显存消耗更大"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 321,
    "origin": "local-question-bank",
    "meta": "题库第 321 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "你发现检索到的切片里常常遗漏上下文，导致回答片段化。下列哪些是有效且合理的改进\n措施？",
    "options": [
      {
        "label": "A",
        "text": "改用 “句子窗口切片” 或 “滑动窗口检索”"
      },
      {
        "label": "B",
        "text": "增大 chunk_overlap"
      },
      {
        "label": "C",
        "text": "避免切片，将文档完整的拼接到提示词中"
      },
      {
        "label": "D",
        "text": "适当调大召回文档切片数量（例如从 Top3 调整为 Top5）"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 322,
    "origin": "local-question-bank",
    "meta": "题库第 322 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "multiple",
    "question": "如果将 RAG 与开卷考试相类比，下列哪两项描述最符合它们的相同之处？",
    "options": [
      {
        "label": "A",
        "text": "都是通过引入外部知识来增强输出"
      },
      {
        "label": "B",
        "text": "人的思维与大模型的权重参数，都会随着外部知识的输入而发生改变"
      },
      {
        "label": "C",
        "text": "都需要提前对知识作出标记，来帮助检索"
      },
      {
        "label": "D",
        "text": "都不需要对问题本身进行理解即可回答"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "A 外部知识增强输出（RAG 检索知识，开卷考试查资料）；C 知识提前标记辅助检索；B RAG\n不改变模型权重，开卷不涉及权重类比；D 错误（均需理解问题）",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 323,
    "origin": "local-question-bank",
    "meta": "题库第 323 题",
    "category": "企业落地",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在开发一款基于大语言模型的会议纪要生成工具时，团队发现模型在处理会议记录时经常\n遗漏关键决议内容，导致生成的纪要不够准确和全面。以下哪两个选项能较低成本地解决这一\n问题？",
    "options": [
      {
        "label": "A",
        "text": "增加模型的训练数据量，特别是包含更多会议记录样本的数据集"
      },
      {
        "label": "B",
        "text": "要求模型在输出纪要时使用特定格式（如紫色字体或表格形式）"
      },
      {
        "label": "C",
        "text": "在提示词中明确角色定义，例如 “你是一名专业秘书，负责从会议记录中提取所有关键决议\n和行动项”"
      },
      {
        "label": "D",
        "text": "要求模型先对会议记录中的行动项和决议进行逐句摘要标记，再生成最终的纪要"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "选项通过提示词优化和流程设计，低成本解决模型遗漏关键内容的问题，而 A、B 分别\n因成本高或无关性被排除。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 324,
    "origin": "local-question-bank",
    "meta": "题库第 324 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在评测机制里，你发现自动化评分一直偏高，但实际用户反馈一般。以下哪三项有可能提\n高评测的可信度？",
    "options": [
      {
        "label": "A",
        "text": "在构建测试集时，增加业务专家的打分环节"
      },
      {
        "label": "B",
        "text": "调整自动化评测工程的提示词及阈值，让其更接近真实用户判断标注"
      },
      {
        "label": "C",
        "text": "基于现有的评测集，增加自动化评测的频次"
      },
      {
        "label": "D",
        "text": "根据线上用户问题类型的分布，修正测试样本集的问题分布"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "题库原文未提供额外解析。",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 325,
    "origin": "local-question-bank",
    "meta": "题库第 325 题",
    "category": "微调与评测",
    "difficulty": "中",
    "kind": "multiple",
    "question": "在初步构建好大模型应用后，应该对它进行 “自动化评测”，如何理解自动化？",
    "options": [
      {
        "label": "A",
        "text": "自动化的评测指标由大模型制定"
      },
      {
        "label": "B",
        "text": "自动化的评测集由大模型生成"
      },
      {
        "label": "C",
        "text": "自动化指的是通过引入大模型来减少人为查验的工作方式"
      },
      {
        "label": "D",
        "text": "自动化的前提是要有业务专家参与构建评测集"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "A、B 错误 指标和评测集需人工主导，而非模型完全生成",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  },
  {
    "id": 326,
    "origin": "local-question-bank",
    "meta": "题库第 326 题",
    "category": "RAG",
    "difficulty": "中",
    "kind": "single",
    "question": "公司新发了《远程办公规定》，你想让现有答疑机器人掌握这份规定的内容。基于已经搭\n建好的 RAG 应用，你应该怎么做？",
    "options": [
      {
        "label": "A",
        "text": "在提示词模板中增加远程办公规定的内容"
      },
      {
        "label": "B",
        "text": "将新文档分块后更新向量数据库"
      },
      {
        "label": "C",
        "text": "微调大模型以确保大模型能理解新规定的内容"
      },
      {
        "label": "D",
        "text": "使用纯规则引擎匹配"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "基于 RAG 架构，更新外部知识的正确方式是更新向量数据库（B 选项），这是 RAG 动态\n扩展知识的标准操作，低成本且高效",
    "source": {
      "title": "本地导入题库",
      "url": "./question-bank.pdf"
    }
  }
];
window.CATEGORY_ORDER = CATEGORY_ORDER;
window.CATEGORY_META = CATEGORY_META;
window.REFERENCE_LINKS = REFERENCE_LINKS;
window.QUESTION_BANK = QUESTION_BANK;
