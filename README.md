# Retail-AI-Agent（半开源版 / Open-Core）

> **线上完整版体验地址（2,700+ 真实在售 SKU）：** https://retail.abobb.site

**Retail-AI-Agent** 是一个面向真实零售场景的 **AI 导购顾问**。本项目采用 **Nuxt 3 + Tailwind CSS + SSE 流式交互** 构建前端，后端结合向量检索、结构化参数校验与实时场景约束，主打**「不胡编货号、不瞎写价格、结合实时天气与预算硬筛」**。

---

## 开源与闭源边界说明（Open-Core）

为了保护核心提示词工程、检索准确度管线及已清洗的商品库资产，本项目采用 **半开源（Open-Core）** 模式发布：

### ✅ 本公开仓库包含（MIT 协议）
- **完整前端界面与流式交互（`frontend/`）**：
  - Nuxt 3 + Vue 3 对话式导购界面（`pages/index.vue`、`components/`、`composables/useChat.ts`）
  - 垂类专场预设（`constants/showcases.ts`）、商品推荐卡片（`RecommendationCard.vue`）及 SSE 协议解析
  - 内置开箱即用的 **Demo `/api/chat` 演示接口**，拉取代码后直接 `npm run dev` 即可体验完整前端交互与卡片渲染
- **架构与产品文档（`docs/`）**：
  - 系统架构设计、PRD 及多轮迭代文档
- **数据库建表迁移脚本（`worker/migrations/`）**：
  - D1 SQLite 商品表、结构化规格（`specs_json`）与多维筛选字段（Facets）设计
- **评测集结构（`evals/`）**：
  - 黄金测试集与基线格式参考

### 🔒 闭源商业核心（不包含在本仓库中）
- Cloudflare Worker 核心混合检索引擎、品类别名词典与三态场景约束翻译器（`worker/`）
- 服务端买手选品 Prompt、防幻觉「验钞机」回读核验、实时天气联动及视觉质检模块（`frontend/server/utils/`）
- 已清洗核验的 2,700+ SKU 真实商品数据集及批量入库/洗数脚本（`frontend/server/data/`、`scripts/`）

---

## 本地快速启动（前端 + Demo 模式）

```bash
cd frontend
npm install
npm run dev
```

启动后访问 `http://localhost:3000`，即可本地运行完整界面并通过内置 Demo SSE 接口体验交互效果。

---

## 店铺接入与商业合作

如果你有**品牌独立站、垂类买手店或电商团队**，希望把自己的真实商品库接入完整版 **Retail-AI-Agent** 引擎（支持免费试跑接入、专属部署或定制开发），欢迎先去线上体验：https://retail.abobb.site ，或通过我 GitHub 主页的联系方式与我沟通。
