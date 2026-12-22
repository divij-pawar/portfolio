import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 100,
  title: "LangChain RAG: Document Search and Semantic Q&A",
  shortTitle: "LangChain RAG",
  category: "AI & search",
  description: "A retrieval-augmented generation pipeline over PDF and JSON documents with hybrid vector and keyword search.",
  fullDescription: "A retrieval-augmented generation pipeline over PDF and JSON documents. It combines Chroma vector embeddings with Whoosh keyword search for hybrid retrieval, exposes the pipeline through a FastAPI backend, and offers a Streamlit front end for question answering.",
  stack: ["Python", "LangChain", "Chroma", "Whoosh", "FastAPI", "Streamlit"],
  github: "https://github.com/divij-pawar/Laangchain-rag",
};

export default project;
