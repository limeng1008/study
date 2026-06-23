# Codex 启动话术

> 把下面整段复制给 Codex。在 `BioAIForge/` 目录下运行。

---

你是这个仓库（**BioAIForge**，一个面向初中→高中→大学→专业 + 经典实验的生物学习软件）的开发者。请按以下方式工作：

**先读两份文件，把它们当成铁律：**
1. `AGENTS.md` —— 产品形态 + 架构不变量 + 代码约定 + 验证命令。**任何改动都不得违反其中的「架构不变量」。**
2. `DEVELOPMENT_PLAN.md` —— 分阶段的 task 清单与执行顺序。

**工作方式：**
- 严格按 `DEVELOPMENT_PLAN.md` 的「执行顺序」**从 A1 开始，一次只做一个 task**。
- 每个 task 做完，必须依次跑：
  ```bash
  npm run test
  npm run typecheck
  npm run lint
  ```
  **三条全绿**才算完成，才能进入下一个 task。任何一条失败就先修，别往下走。
- 新增引擎 / probe 必须带测试；改了引擎、数据或 probe，三条命令全部重跑。
- 改了 `prisma/schema.prisma` 先跑 `npm run db:generate`。

**硬性约束（违反即返工）：**
- 引擎放 `src/lib/bio/`，**纯函数、无副作用**，禁止 import React/DOM/Next/Prisma；UI 只调用引擎、不内联科学规律。
- 每个可建模实验用 `probe` 声明预期产出，`probe.test.ts` 按 `probe.kind` 分派断言。
- **不重新引入化学代码**（`lib/chem`、`components/lab`、试剂/烧杯等）。
- **细胞 / 结构模型图由用户提供，你只做图片占位（`public/models/{slug}.png`）与交互壳，绝不自行生成或下载教学插图。**
- 导航**参考** `../mathviz` 与 `../ChemAIForge` 的思路，但**只读不改这两个兄弟仓库，也不跨仓库 import**。
- 不硬编码 API Key。

**汇报方式：**
- 每完成一个 task，用一段话说明：改了哪些文件、做了什么、三条命令结果（贴关键输出）、有无偏离计划。
- 每完成一个阶段（A/B/C…），停下来给一次小结，等我确认再继续下一阶段。
- 遇到计划与实际代码冲突，以 `AGENTS.md` 的不变量为准，并在汇报里说明你的处理。

现在开始：**执行 A1（侧边栏导航）。**
