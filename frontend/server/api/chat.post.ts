import type { H3Event } from 'h3'

interface IncomingMessage {
  role: 'assistant' | 'user'
  content: string
}

const DEMO_PRODUCTS = [
  {
    sku_id: 'demo-jacket-001',
    name: '3-Layer Storm Shell 硬壳冲锋衣（Demo 示例款）',
    brand: 'Outdoor Demo',
    category: '服饰 · 冲锋衣',
    image: '/preview.png',
    image_status: 'source_verified',
    spec_badges: [
      { key: 'weather_protection', label: '防护', value: '防风 / 防水' },
      { key: 'fabric', label: '面料', value: '三层压胶硬壳' },
      { key: 'season', label: '季节', value: '秋 / 冬' },
    ],
    is_verified: true,
    department: 'apparel',
    price: 1299,
    price_range: 'CNY 1299',
    budget_tier: '1500 以内',
    consultant_summary: '这是一条来自 Open-Core 开源版 Demo 接口的示例商品卡片。完整商业版后端包含实时天气联动、Vectorize 向量检索、D1 验钞机校验与 2,700+ SKU 真实商品库。',
    materials: '三层防水透气膜',
    craftsmanship: '全压胶接缝防风防水',
    pairing_note: 'Demo 示例数据，仅供前端 UI 与 SSE 协议演示。',
    style_tags: ['户外徒步', '防风保暖'],
    room_tags: [],
    signature_specs: ['防护：防风 / 防水', '面料：三层压胶硬壳'],
    matched_preferences: ['防风', '户外'],
    why_this: ['防风防水硬壳结构，适合高海拔或大风天气徒步'],
    ideal_for: ['周末徒步、秋冬防风通勤'],
    avoid_for: ['夏季高温室内穿着'],
    why_not_others: '',
    scenarios: ['徒步', '通勤'],
    source_url: 'https://retail.abobb.site',
  },
  {
    sku_id: 'demo-chair-002',
    name: 'Ergonomic Mesh Pro 人体工学办公椅（Demo 示例款）',
    brand: 'Workspace Demo',
    category: '家具 · 办公椅',
    image: '/preview.png',
    image_status: 'source_verified',
    spec_badges: [
      { key: 'primary_material', label: '主材', value: '高弹透气网布' },
      { key: 'load_capacity_kg', label: '承重', value: '136 kg' },
      { key: 'capacity_or_size', label: '规格', value: '久坐腰靠可调' },
    ],
    is_verified: true,
    department: 'furniture',
    price: 1399,
    price_range: 'CNY 1399',
    budget_tier: '1500 以内',
    consultant_summary: '这是一条来自 Open-Core 开源版 Demo 接口的示例商品卡片。线上完整版可直接连接店铺真实商品库与预算硬筛。',
    materials: '透气网布 + 铝合金五星脚',
    craftsmanship: '自适应腰部支撑',
    pairing_note: 'Demo 示例数据，仅供前端 UI 与 SSE 协议演示。',
    style_tags: ['久坐办公', '工学支撑'],
    room_tags: ['书房', '办公室'],
    signature_specs: ['主材：高弹透气网布', '承重：136 kg'],
    matched_preferences: ['久坐', '办公椅'],
    why_this: ['预算 1500 以内兼顾透气网布与可调腰靠'],
    ideal_for: ['长时间写代码、居家办公人群'],
    avoid_for: ['偏好全真皮软包沙发坐感的人'],
    why_not_others: '',
    scenarios: ['办公', '书房'],
    source_url: 'https://retail.abobb.site',
  },
]

function writeEvent(event: H3Event, name: string, data: unknown) {
  const res = event.node.res
  if (res.writableEnded || res.destroyed) return
  res.write(`event: ${name}\n`)
  res.write(`data: ${JSON.stringify(data)}\n\n`)
}

export default defineEventHandler(async (event) => {
  const body = await readBody<{ messages?: IncomingMessage[] }>(event).catch(() => null)
  const latest = [...(body?.messages ?? [])].reverse().find((m) => m.role === 'user')?.content?.trim() ?? ''

  event.node.res.setHeader('Cache-Control', 'no-cache')
  event.node.res.setHeader('Connection', 'keep-alive')
  event.node.res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  event.node.res.setHeader('X-Accel-Buffering', 'no')

  writeEvent(event, 'stage', { stage: 'intent', label: '正在理解你的需求（Open-Core Demo）' })
  await new Promise((r) => setTimeout(r, 250))

  const product = /椅|沙发|桌|办公/.test(latest) ? DEMO_PRODUCTS[1] : DEMO_PRODUCTS[0]
  const reply = `【Open-Core 开源演示模式】已收到你的需求「${latest || '示例查询'}」。这里展示的是前端 SSE 流式交互与卡片渲染 Demo；完整版服务端检索、实时天气联动、防幻觉验钞机与商品库已闭源部署于 https://retail.abobb.site 。`

  writeEvent(event, 'chunk', { text: reply })
  writeEvent(event, 'product', { product })
  writeEvent(event, 'meta', {
    mode: 'catalog',
    engine: 'catalog',
    pipeline: 'catalog_grounded',
    status: 'recommend',
    stage: 'rag_recommendation',
    verified: true,
    sku_id: product.sku_id,
    recommendation: product,
  })
  writeEvent(event, 'done', { source: 'open_core_demo' })
  event.node.res.end()
})
