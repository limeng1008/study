# AGENTS.md — BioAIForge

AI 驱动的**生物**虚拟实验平台。Fork 自 `../ChemAIForge`，复用其
「纯函数引擎 + 数据驱动实验目录 + probe 契约测试 + AI 导师/报告」骨架，
把化学反应引擎替换为生物学引擎。开发任务见 [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md)。

## 产品形态

面向 **初中 → 高中 → 大学 → 专业** 四学段的生物学习软件，外加一条 **经典实验（生物科学史）** 线。
左侧栏导航按这 5 组组织（**参考 `../mathviz/client` 的 `Sidebar` 与 `../ChemAIForge` 的 `Navbar`**）。
每个实验：能建模的接引擎并用 `probe` 验证；细胞 / 结构类用**图片占位**（图由用户提供，放 `public/models/{slug}.png`）。

## 架构不变量（必须遵守，违反即视为错误）

1. **引擎是唯一事实来源**。所有可建模的科学计算放在 `src/lib/bio/<domain>.ts`，
   **纯函数、无副作用**，禁止 `import` React / DOM / Next / Prisma。UI 只调用引擎、不内联规律。
2. **probe 契约**。每个"可建模"实验在 `src/data/experiments/*.ts` 用 `probe` 声明预期产出；
   `src/data/experiments/probe.test.ts` 按 `probe.kind` 分派到对应引擎断言。
   纯观察 / 概念类实验可省略 `probe`。
3. **双轴目录**。实验 = `category`（主题）× `stage`（学段：初中 JUNIOR / 高中 SENIOR / 大学 COLLEGE / 专业 PRO）。
   新增主题先加 `ExperimentCategory` 枚举；每个实验必带 `stage`。
4. **可视化（模型图）可先占位**（`ExperimentStage`），但**引擎 + 数据 + probe 必须先行且测试通过**。
   先有可验证的模型，再有图。
5. **不重新引入化学**（`lib/chem`、`components/lab`、试剂/烧杯/反应等概念）。
6. **禁止硬编码 API Key**（配置读取见 `src/server/ai/config.ts`：CC Switch → 环境变量）。
7. **模型图用图片占位**：细胞 / 结构类可视化渲染 `public/models/{slug}.png`（缺失则显示占位）。
   图片**由用户提供**，**不要 AI 生成教学图**（准确性不可控）。
8. **引擎类实验用代码交互组件**（如 Punnett 方格、种群曲线），其余用图片占位——
   二者在实验台按实验类型分派。
9. **经典实验**用 `classic` 标志，跨学段单独成「经典实验」导航组；
   其详情展示「背景 → 设计 → 对照 → 结果 → 结论 → 意义」科学史步骤。

## 代码约定

- 注释**中英混合**，每个文件顶部用一段中文说明职责（对齐现有风格）。
- TypeScript **strict**；路径别名 `@/*` → `src/*`。
- 引擎纯函数 + 同名 `*.test.ts`；UI 用 Tailwind，深浅色用 `foreground / surface / brand` 语义色，禁止硬编码 `#333` 类前景色。
- 新增枚举值后，记得在 `src/components/experiment/labels.ts` 补中文标签。

## 验证（每个 task 完成后必须全绿，缺一不可）

```bash
cd BioAIForge
npm run test         # vitest，全部通过
npm run typecheck    # tsc --noEmit，0 错误
npm run lint         # eslint，尽量 0 警告
```

依赖已安装。改了 `prisma/schema.prisma` 后先跑 `npm run db:generate`。
**新引擎必须带测试；改了引擎/数据/probe 任一处，三条命令都要重新跑绿再进入下一个 task。**

## 现状（起点）

- 引擎：`src/lib/bio/genetics.ts`（`cross()` 杂交、`hardyWeinberg()` 群体平衡）
- 数据：`src/data/experiments/genetics.ts`（8 个遗传实验，贯穿初中→专业）
- probe：`ModelProbe` 当前仅 `GeneticsProbe`（`kind: "genetics"`），见 `src/data/experiments/types.ts`
- 测试：5 文件 68 用例全绿；`tsc` 0 错
- 模型图：占位 `src/components/experiment/ExperimentStage.tsx`，未接入真实可视化
- 双轴：`stage` 已打通 schema→seed→service→DTO→API，但**筛选 UI 尚未暴露 stage**
