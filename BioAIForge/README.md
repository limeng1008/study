<div align="center">

# 🧬 BioAIForge

**AI 驱动的生物虚拟实验平台**

浏览器里做生物实验：可验证的模型引擎、覆盖初中到专业四学段、AI 导师与实验报告。

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript)

</div>

> Fork 自 [ChemAIForge](../ChemAIForge)，复用其「纯函数引擎 + 数据驱动实验目录 + probe 契约测试 + AI 导师/报告」骨架，把化学反应引擎替换为生物学引擎。

## ✨ 设计主线

- **可验证的模型引擎**：遗传杂交、群体遗传等核心模型为纯函数（`src/lib/bio/`），每个实验用 `probe` 声明预期比值，由测试断言「真能算对」。
- **一个引擎，四种深度**：同一主题随学段（初中 / 高中 / 大学 / 专业）逐级加深——初中看概念、高中算比值、大学建模型、专业接真实数据。
- **双轴实验目录**：学段（stage）× 主题（category：遗传 / 生态 / 进化 / 生化代谢 / 分子生物 / 细胞生理）。
- **AI 实验导师 / 报告**：复用 Claude API 流式问答与结构化报告，system prompt 按学段调整深度。
- **零登录**：访客模式，打开即用。

## 🧪 当前进度（首批纵切：遗传）

遗传引擎 `cross()` / `hardyWeinberg()` 已就位，配套 8 个实验跨越四学段：

| 学段 | 实验 | 引擎断言 |
|---|---|---|
| 初中 | 显性与隐性性状 | `Dd×Dd → 3:1` |
| 高中 | 分离定律 / 自由组合 / 测交 | `3:1` · `9:3:3:1` · `1:1` |
| 大学 | 哈代-温伯格平衡 / 连锁互换 | `p²+2pq+q²` |
| 专业 | QTL 定位 / GWAS | （概念，待建模型）|

> **可视化（模型图）暂为占位**：细胞模型 / 遗传图解 / 种群曲线的渲染器尚未接入，实验台显示占位舞台，AI 导师可正常使用。

## 🛠 技术栈

- **框架**：Next.js 14（App Router）· **语言**：TypeScript（strict）
- **样式**：Tailwind CSS · **数据库**：SQLite + Prisma ORM
- **AI**：Claude API（CC Switch 或环境变量配置）· **测试**：Vitest

## 🚀 快速开始

```bash
npm install                 # 安装依赖（postinstall 自动 prisma generate）
cp .env.example .env        # 准备环境变量
npm run db:push             # 同步 schema 到 SQLite
npm run db:seed             # 写入遗传实验
npm run dev                 # 启动 (http://localhost:3000)
```

## 📁 目录结构

```
src/
├── app/                    # Next.js 页面、布局与 API 路由
├── components/
│   ├── ai/                 # AI 导师对话（流式）
│   └── experiment/         # 实验卡片 / 筛选 / 可视化占位舞台
├── lib/bio/                # 生物引擎（genetics：cross / hardyWeinberg）
├── data/experiments/       # 实验数据定义 + 数据驱动测试（catalog / probe）
└── server/                 # 服务端业务（experiments / session / ai）
prisma/                     # schema、seed
```

## 🧪 测试

```bash
npm run test         # Vitest（遗传引擎规律、目录字段、probe 契约）
npm run typecheck    # tsc --noEmit
```

## 🗺 路线图

- [ ] 遗传可视化：Punnett 方格组件、自绘参数化细胞模型
- [ ] 生态引擎：逻辑斯蒂 / Lotka-Volterra（ODE）
- [ ] 进化引擎：选择 / 漂变 / Wright-Fisher
- [ ] 分步讲解 + edge-tts 双声（复用 ChemAIForge / mathviz 方案）

## License

[MIT](LICENSE)
