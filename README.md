# Retail-AI-Agent (Open-Core Edition)

> **Live Production Demo (2,700+ Real SKUs):** https://retail.abobb.site

This is the **Open-Core** public repository for **Retail-AI-Agent** — an AI-powered retail shopping concierge built with **Nuxt 3 + Tailwind CSS + SSE Streaming**, backed by a grounded product catalog architecture.

## Open-Source vs. Closed-Source Scope

To protect commercial data assets, prompt engineering, and retrieval accuracy pipelines, this project adopts an **Open-Core** model:

### Included in This Public Repository (MIT License)
- **Frontend UI & Streaming Client (`frontend/`)**:
  - Complete Nuxt 3 + Vue 3 conversational shopping interface (`pages/index.vue`, `components/`, `composables/useChat.ts`)
  - Showcase presets (`constants/showcases.ts`), product recommendation card (`RecommendationCard.vue`), and SSE protocol handling
  - Built-in Demo `/api/chat` endpoint so you can run `npm run dev` out of the box
- **Architecture & Product Docs (`docs/`)**:
  - System architecture, PRD, and design handbooks
- **Database Schema Migrations (`worker/migrations/`)**:
  - D1 SQLite schema evolution for structured specs and catalog facets
- **Evaluation Benchmark Structure (`evals/`)**:
  - Golden test cases and baseline format

### Closed-Source Commercial Core (Not Included)
- Production Cloudflare Worker retrieval engine, taxonomy/alias resolver, and three-state scene constraint translator (`worker/`)
- Server-side LLM buyer prompts, hallucination-proof SKU verification ("fact-checker"), real-time weather context resolver, and visual image judge (`frontend/server/utils/`)
- Curated 2,700+ SKU catalog dataset & ingestion/enrichment pipelines (`frontend/server/data/`, `scripts/`)

## Quick Start (Frontend + Demo Mode)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` to explore the full conversational UI with built-in SSE demo responses.

## Store Onboarding & Collaboration

If you run a brand store, independent e-commerce site, or specialty retail shop and want to try plugging your own catalog into the full Retail-AI-Agent engine (pilot onboarding / custom deployment), feel free to reach out via the contact info on my GitHub profile or try the live demo at https://retail.abobb.site.
