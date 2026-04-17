from __future__ import annotations

from pathlib import Path
import json
import re

from pypdf import PdfReader


CATEGORY_ORDER = [
    "基础原理",
    "Transformer",
    "RAG",
    "智能体",
    "微调与评测",
    "推理与部署",
    "算力服务器",
    "企业落地",
]

CATEGORY_META = {
    "基础原理": {"headline": "先把模型基础打稳，再刷架构和工程题。"},
    "Transformer": {"headline": "这部分更像常见笔试里的原理辨析题。"},
    "RAG": {"headline": "检索、切片、向量库和重排，是最常见的应用题组合。"},
    "智能体": {"headline": "智能体题更看流程设计、工具边界和容错。"},
    "微调与评测": {"headline": "训练、SFT、LoRA 和评测设计，是高频考点。"},
    "推理与部署": {"headline": "部署题常卡在延迟、吞吐、量化和服务稳定性。"},
    "算力服务器": {"headline": "服务器和集群题考的是大模型工程基础设施感觉。"},
    "企业落地": {"headline": "合规、流程和业务价值，是落地题的最后一层。"},
}

REFERENCE_LINKS = [
    {
        "title": "本地导入题库",
        "note": "当前题库主来源，已结构化为可刷题格式。",
        "url": "./question-bank.pdf",
    },
    {
        "title": "Hugging Face Transformers 文档",
        "note": "用于校验生成、KV Cache 等基础概念。",
        "url": "https://huggingface.co/docs/transformers/en/llm_tutorial",
    },
    {
        "title": "Hugging Face PEFT LoRA 文档",
        "note": "用于校验 LoRA / PEFT 相关概念。",
        "url": "https://huggingface.co/docs/peft/en/conceptual_guides/lora",
    },
    {
        "title": "LangChain RAG 概念文档",
        "note": "用于校验 RAG 术语与流程概念。",
        "url": "https://python.langchain.com/docs/concepts/rag/",
    },
    {
        "title": "Retrieval-Augmented Generation 论文",
        "note": "RAG 原始论文。",
        "url": "https://arxiv.org/abs/2005.11401",
    },
    {
        "title": "Attention Is All You Need",
        "note": "Transformer 原始论文。",
        "url": "https://arxiv.org/abs/1706.03762",
    },
    {
        "title": "LoRA 论文",
        "note": "参数高效微调的经典来源。",
        "url": "https://arxiv.org/abs/2106.09685",
    },
    {
        "title": "QLoRA 论文",
        "note": "量化微调的经典来源。",
        "url": "https://arxiv.org/abs/2305.14314",
    },
]


def classify_category(text: str) -> str:
    text_lower = text.lower()

    rag_keywords = [
        "rag",
        "检索",
        "向量",
        "embedding",
        "切片",
        "chunk",
        "召回",
        "重排",
        "rerank",
        "向量数据库",
        "知识库",
    ]
    agent_keywords = [
        "agent",
        "代理",
        "工具调用",
        "tool",
        "function call",
        "workflow",
        "模块",
        "智能体",
    ]
    tuning_keywords = [
        "微调",
        "训练",
        "optimizer",
        "epoch",
        "loss",
        "lora",
        "sft",
        "qlora",
        "backward",
        "评测",
    ]
    infer_keywords = [
        "推理",
        "部署",
        "延迟",
        "吞吐",
        "流式",
        "vllm",
        "量化",
        "batch",
        "cache",
        "top_k",
        "top_p",
    ]
    infra_keywords = [
        "gpu",
        "服务器",
        "算力",
        "nvlink",
        "rdma",
        "a100",
        "h100",
        "显存",
        "机房",
        "集群",
    ]
    business_keywords = [
        "备案",
        "用户",
        "app",
        "上线",
        "审核",
        "合规",
        "企业",
        "规定",
        "成本",
        "安全",
    ]
    transformer_keywords = [
        "transformer",
        "注意力",
        "self-attention",
        "多头",
        "token",
        "位置编码",
        "kv",
    ]

    if any(keyword in text_lower for keyword in rag_keywords):
        return "RAG"
    if any(keyword in text_lower for keyword in agent_keywords):
        return "智能体"
    if any(keyword in text_lower for keyword in tuning_keywords):
        return "微调与评测"
    if any(keyword in text_lower for keyword in infer_keywords):
        return "推理与部署"
    if any(keyword in text_lower for keyword in infra_keywords):
        return "算力服务器"
    if any(keyword in text_lower for keyword in business_keywords):
        return "企业落地"
    if any(keyword in text_lower for keyword in transformer_keywords):
        return "Transformer"
    return "基础原理"


def classify_difficulty(question: str, options: list[dict], answers: list[str]) -> str:
    score = 0
    if len(options) >= 5:
        score += 1
    if len(answers) >= 2:
        score += 1
    if len(question) >= 120:
        score += 1
    if "python" in question.lower() or "代码" in question:
        score += 1

    if score <= 1:
        return "中"
    if score == 2:
        return "中高"
    return "高"


def normalize_space(text: str) -> str:
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def sanitize_line(text: str) -> str:
    text = re.sub(r"[A-Za-z]{0,4}\s*大模型-\d+\.png", "", text)
    return text.strip()


def parse_local_pdf(pdf_path: Path) -> list[dict]:
    reader = PdfReader(str(pdf_path))
    lines: list[str] = []

    for page in reader.pages:
      page_text = page.extract_text() or ""
      for raw_line in page_text.splitlines():
          line = re.sub(r"VX[:：]\s*Xiari8522", "", raw_line).strip()
          line = sanitize_line(line)
          if line:
              lines.append(line)

    questions: list[dict] = []
    current: dict | None = None
    section = "stem"
    current_option_label: str | None = None

    def start_question(number: int, first_line: str) -> dict:
        return {
            "number": number,
            "stem_lines": [first_line] if first_line else [],
            "options": [],
            "option_map": {},
            "answer_letters": [],
            "explanation_lines": [],
        }

    def flush_question() -> None:
        nonlocal current
        if not current:
            return

        stem = normalize_space("\n".join(current["stem_lines"]))
        options = current["options"]
        answers = current["answer_letters"]

        if not stem or not options or not answers:
            current = None
            return

        question = {
            "id": len(questions) + 1,
            "origin": "local-question-bank",
            "meta": f"题库第 {current['number']} 题",
            "category": classify_category(stem),
            "difficulty": classify_difficulty(stem, options, answers),
            "kind": "multiple" if len(answers) > 1 else "single",
            "question": stem,
            "options": options,
            "answer": answers,
            "explanation": normalize_space("\n".join(current["explanation_lines"])) or "题库原文未提供额外解析。",
            "source": {
                "title": "本地导入题库",
                "url": "./question-bank.pdf",
            },
        }

        questions.append(question)
        current = None

    for line in lines:
        if "\u3001" in line:
            head, tail = line.split("\u3001", 1)
            if head.isdigit():
                flush_question()
                current = start_question(int(head), tail.strip())
                section = "stem"
                current_option_label = None
                continue

        if not current:
            continue

        if line.startswith("答案：") or line.startswith("答案:"):
            raw_answer = line.split("：", 1)[-1] if "：" in line else line.split(":", 1)[-1]
            current["answer_letters"] = [char for char in raw_answer if char in "ABCDEF"]
            section = "answer"
            current_option_label = None
            continue

        if line.startswith("解析：") or line.startswith("解析:"):
            raw_explanation = line.split("：", 1)[-1] if "：" in line else line.split(":", 1)[-1]
            current["explanation_lines"].append(raw_explanation.strip())
            section = "explanation"
            current_option_label = None
            continue

        if len(line) >= 2 and line[0] in "ABCDEF" and line[1] in ".．":
            label = line[0]
            option_obj = {"label": label, "text": line[2:].strip()}
            current["options"].append(option_obj)
            current["option_map"][label] = option_obj
            current_option_label = label
            section = "options"
            continue

        if section == "stem":
            current["stem_lines"].append(line)
        elif section == "options" and current_option_label:
            current["option_map"][current_option_label]["text"] += "\n" + line
        elif section in {"answer", "explanation"}:
            current["explanation_lines"].append(line)

    flush_question()
    return questions


def write_js(questions: list[dict], target: Path) -> None:
    js = "\n".join(
        [
            f"const CATEGORY_ORDER = {json.dumps(CATEGORY_ORDER, ensure_ascii=False, indent=2)};",
            f"const CATEGORY_META = {json.dumps(CATEGORY_META, ensure_ascii=False, indent=2)};",
            f"const REFERENCE_LINKS = {json.dumps(REFERENCE_LINKS, ensure_ascii=False, indent=2)};",
            f"const QUESTION_BANK = {json.dumps(questions, ensure_ascii=False, indent=2)};",
            "window.CATEGORY_ORDER = CATEGORY_ORDER;",
            "window.CATEGORY_META = CATEGORY_META;",
            "window.REFERENCE_LINKS = REFERENCE_LINKS;",
            "window.QUESTION_BANK = QUESTION_BANK;",
            "",
        ]
    )
    target.write_text(js, encoding="utf-8")


def main() -> None:
    pdf_path = next(Path(".").glob("*.pdf"))
    questions = parse_local_pdf(pdf_path)
    if len(questions) != 326:
        raise SystemExit(f"解析到 {len(questions)} 题，和预期 326 不一致。")

    write_js(questions, Path("questions.js"))
    print(f"已生成 questions.js，共 {len(questions)} 题。")


if __name__ == "__main__":
    main()
