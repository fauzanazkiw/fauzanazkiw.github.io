---
area: "Final-year research"
title: "RAG WhatsApp Chatbot"
order: 2
summary: "A RAG-based WhatsApp customer service chatbot built as an n8n workflow connecting the WhatsApp Business API, a vector database and an LLM. Tested across 15 scenarios with 98% response accuracy and an average response time of 8 seconds."
status: released
role: "Final-year research"
years: "2026"
stack: ["n8n", "WhatsApp Business API", "Vector database", "LLM", "RAG"]
stats:
  - value: "95%"
    label: "response accuracy"
  - value: "8 s"
    label: "average response time"
  - value: "15"
    label: "test scenarios"
---

## Why it exists

My final-year research at Universitas Putra Bangsa asked whether a customer service chatbot on WhatsApp could answer from the right information instead of guessing. I built a retrieval-augmented generation (RAG) pipeline so each reply is grounded in retrieved context.

## What I built

An automated n8n workflow that connects three parts:

- **WhatsApp Business API:** receives the incoming customer message and sends the reply.
- **A vector database:** stores and retrieves the knowledge the answer should be based on.
- **An LLM:** generates the final reply from the retrieved context.

The workflow chains them without manual steps: a message comes in, relevant context is retrieved, the model answers, and the reply goes back to WhatsApp.

## The hard parts

### 1. Grounding answers with RAG

The model only sees what retrieval gives it. The vector database lookup is therefore the step that decides whether the reply is on topic.

### 2. Measuring it

I tested 15 scenarios. The chatbot answered with 95% response accuracy, at an average response time of 8 seconds.

## What changed

The result is a working RAG workflow in n8n that connects the WhatsApp Business API, a vector database and an LLM.
