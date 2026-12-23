import type { SkillEntry } from '../../types';

const skillGroup: SkillEntry = {
  order: 20,
  category: "AI & LLM systems",
  items: [
    "LangChain",
    "LangSmith",
    "MCP",
    "RAG",
    "pgvector",
    "Chroma",
    "Voyage AI embeddings",
    "Whoosh",
    "Claude / Gemini / Llama / Qwen",
    "OpenRouter",
    "Ollama",
    "Hermes Agent",
    "Multi-agent orchestration",
    "PyTorch",
    "Hugging Face Transformers",
    "PEFT / LoRA",
    "scikit-learn",
  ],
  match: {
    "Multi-agent orchestration": ["multi-agent"],
    "RAG": ["RAG", "retrieval-augmented generation"],
  },
};

export default skillGroup;
