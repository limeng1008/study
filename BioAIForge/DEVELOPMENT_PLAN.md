# BioAIForge 开发计划（供 Codex 执行）

> 先读 [AGENTS.md](./AGENTS.md) 的「产品形态」「架构不变量」「验证」。**按顺序、一次一个 task 执行**，
> 每个 task 完成后跑 `npm run test && npm run typecheck && npm run lint`，**全绿才进入下一个**。
> 不跨 task 批量改动；引擎不写副作用；不重新引入化学代码。所有路径相对仓库根（`BioAIForge/`）。依赖已安装。

## 产品一句话

面向 **初中 → 高中 → 大学 → 专业** 四学段 + **经典实验（生物科学史）** 的生物学习软件。
左侧栏按这 5 组导航；能建模的实验接引擎（probe 验证），细胞/结构类用**图片占位**（图由用户提供）。

## 数据是导航的事实来源

`src/data/experiments/`（聚合于 `index.ts` 的 `allExperiments`）是**目录与导航的唯一来源**：
含 `stage`、`category`、未来的 `classic` / `classicSteps` / `probe`。
**导航与「经典实验」分组直接读 `allExperiments`（不经 API）**；DB 只是筛选列表页的可查询镜像。

---

## 阶段 A — 外壳与导航（先让产品成形）

### A1. 侧边栏导航（参考另两个项目）
- **目标**：左侧栏按 `初中 / 高中 / 大学 / 专业 / 经典实验` 5 组列出实验，移动端可收起。
- **参考**：`../mathviz/client/src/components/Layout/Sidebar.tsx`（分组+收起+移动端遮罩）、
  `../ChemAIForge/src/components/layout/Navbar.tsx`（顶栏品牌）。**看思路，不要跨仓库 import**。
- **文件（新增/改）**：`src/components/layout/Sidebar.tsx`（新增）、`src/app/layout.tsx`（接入侧栏布局）。
- **规格**：
  - `import { allExperiments } from "@/data/experiments"`，按 `stage` 分 4 组（顺序 初中→专业，用 `STAGE_LABELS`），
    再加第 5 组「经典实验」= `e.classic === true`（A 阶段该组可能为空，B 阶段填充）。
  - 每项链接 `/experiments/{slug}`；当前路由高亮。桌面常驻、移动端抽屉式（参考 mathviz）。
- **验收**：三命令全绿；`npm run dev` 后侧栏 5 组、点击跳转、移动端可收起。

### A2. 目录页补「学段 × 主题」双轴筛选
- **目标**：`/experiments` 可按 `stage` 与 `category` 筛选；卡片显示学段+主题徽标。
- **文件**：`src/components/experiment/FilterBar.tsx`、`src/components/experiment/ExperimentCard.tsx`、`src/app/experiments/page.tsx`。
- **规格**：`ExperimentFilters` 增 `stage`，加学段下拉（`STAGE_OPTIONS`/`STAGE_LABELS`，已在 `labels.ts`）；
  请求拼 `?stage=...`（API 已支持）；卡片加学段徽标（violet 系，参考详情页）。
- **验收**：三命令全绿；下拉可筛、卡片显示学段。

### A3. 图片占位的模型视区
- **目标**：实验台的「模型图」改为**图片占位**——渲染 `public/models/{slug}.png`，缺失则显示占位文案。
- **文件**：`src/components/experiment/ExperimentStage.tsx`、新增目录 `public/models/`（放一个 `.gitkeep`）。
- **规格**：
  - `<img src={`/models/${slug}.png`} onError={切换到占位} … />`；占位沿用现有"建设中"卡片。
  - 组件入参增加 `slug`；lab page 传入。**约定写进注释**：「给某实验配模型图，把图片放 `public/models/{slug}.png` 即可，无需改代码」。
  - 用户自备图片，**不要 AI 生成**。
- **验收**：三命令全绿；放一张 `public/models/{某slug}.png` 后实验台显示该图，删掉后回退占位。

---

## 阶段 B — 经典实验（生物科学史线）

### B1. 数据模型加 `classic` 与 `classicSteps`
- **文件**：`src/data/experiments/types.ts`。
- **规格**：`ExperimentSeed` 增可选字段：
  ```ts
  classic?: boolean;                                   // 是否经典实验（进「经典实验」导航组）
  classicSteps?: { phase: string; title: string; detail: string }[];  // 科学史步骤
  ```
  `phase` 取值约定：`背景 | 设计 | 对照 | 结果 | 结论 | 意义`。
- **验收**：三命令全绿（`catalog.test.ts` 不受影响）。

### B2. 经典实验数据（科学史 canon）
- **文件（新增）**：`src/data/experiments/classic.ts`；在 `index.ts` 聚合。
- **规格**：≥8 个经典实验，每个填 `classic: true` + 完整 `classicSteps`，并归到合适 `stage`/`category`。建议优先：
  - **孟德尔豌豆杂交**（GENETICS/SENIOR，`probe` 用遗传引擎 `Dd×Dd→3:1`）
  - **摩尔根果蝇伴性遗传**（GENETICS/COLLEGE）
  - **格里菲斯肺炎双球菌转化** / **艾弗里体外转化** / **赫尔希-蔡斯噬菌体侵染**（MOLECULAR/SENIOR）
  - **DNA 半保留复制（梅塞尔森-斯塔尔）**（MOLECULAR/COLLEGE）
  - **光合作用探究史（萨克斯 / 恩格尔曼 / 鲁宾-卡门）**（BIOCHEM/SENIOR）
  - **生长素的发现（达尔文 / 温特）**（CELL_PHYSIO/SENIOR）
- **验收**：三命令全绿；侧栏「经典实验」组出现这些实验；带 `probe` 的（孟德尔）通过 `probe.test`。

### B3. 经典实验详情：科学史步骤展示
- **目标**：经典实验详情页渲染 `classicSteps`（背景→设计→对照→结果→结论→意义）的分步卡片。
- **文件**：`src/app/experiments/[slug]/page.tsx`（读 `allExperiments.find(slug)?.classicSteps`，存在则渲染步骤区）。
- **规格**：步骤带阶段标签（不同 `phase` 不同色），有序展示；非经典实验不显示该区。
- **验收**：三命令全绿；经典实验详情页显示科学史步骤；普通实验不变。

---

## 阶段 C — 遗传可视化（引擎类实验的交互组件）

> 实验台按类型分派：**有 `probe.kind==="genetics"` → 交互组件；否则 → 图片占位（A3）；都没有 → 建设中**。

### C1. Punnett 方格组件
- **文件（新增）**：`src/components/bio/PunnettSquare.tsx`。
- **规格**：Props `{ parent1, parent2 }`；用 `gametes()` 作行列表头、`cross()` 的结果填格与比值；
  **不在组件里重算规律**。需要 `normalizeLocus` 就在 `genetics.ts` 改为 `export`（仅导出，补一条单测）。
- **验收**：三命令全绿；最小单测断言「格数 = 配子数²」。

### C2. 遗传实验台接入 Punnett
- **文件**：`src/app/experiments/[slug]/lab/page.tsx`、`src/components/experiment/ExperimentStage.tsx`（或新增 `GeneticsStage`）。
- **规格**：lab page（服务端）用 `allExperiments.find(slug)?.probe` 取 probe；`kind==="genetics"` 时把 `probe.parents` 传给 `PunnettSquare`，否则走 A3 图片占位。
- **验收**：三命令全绿；`mendel-segregation`、`mendel-independent-assortment` 显示正确方格与比值。

### C3. 哈代-温伯格交互图
- **文件（新增）**：`src/components/bio/HardyWeinbergChart.tsx` + 轻量滑块 `src/components/ui/Slider.tsx`（自建，**不要**引已删除的 `components/lab`）。
- **规格**：滑 `p`（0~1）调 `hardyWeinberg(p)`，渲染 `AA/Aa/aa` 三频率柱；接 `hardy-weinberg` 实验台。
- **验收**：三命令全绿；滑块可调、三频率和为 1。

---

## 阶段 D — 生态引擎（复刻"引擎+probe"到第二主题）

### D1. probe 升级为可分派联合类型
- **文件**：`src/data/experiments/types.ts`、`src/data/experiments/probe.test.ts`。
- **规格**：新增 `EcologyProbe { kind:"ecology"; model:"logistic"|"lotka-volterra"; params:Record<string,number>; expect:{ equilibrium?:number; tolerance?:number } }`；
  `ModelProbe = GeneticsProbe | EcologyProbe`；`probe.test.ts` 改 `switch(probe.kind)` 分派。
- **验收**：三命令全绿。

### D2. 生态动态引擎
- **文件（新增）**：`src/lib/bio/ecology.ts` + `ecology.test.ts`。
- **规格**：`logistic({r,K,N0,dt,steps}): number[]`、`lotkaVolterra({alpha,beta,delta,gamma,prey0,pred0,dt,steps}): {prey:number[];pred:number[]}`（RK4 或小步长 Euler）；导出平衡点辅助。纯函数。
- **验收**：三命令全绿；断言：逻辑斯蒂从 `N0<K` 末值 `≈K`（容差 1%）、`N0=K` 恒定；LV 平衡点出发近似恒定、非平衡出发振荡。

### D3. 生态实验数据 + D4. 种群曲线
- **文件**：`src/data/experiments/ecology.ts`（聚合进 `index.ts`，≥5 个跨学段，关键实验带 ecology probe）；
  `src/components/bio/PopulationChart.tsx`（**本仓库未装图表库，优先自绘 SVG 折线**；参数滑块实时重算）。
- **验收**：三命令全绿；`catalog.test` 仍覆盖四学段；生态实验台显示曲线、调参更新。

---

## 阶段 E — 进化引擎（第三主题，按 D 套路复制）

- `src/lib/bio/evolution.ts`：`selection(p,s)`、`wrightFisher({N,p0,generations,seed})`（**随机需固定 seed**）。
- `ModelProbe` 加 `EvolutionProbe`：随机模型只断言**确定性部分**（纯选择下频率单调变化，或固定 seed 的统计区间），**防 flaky**。
- `src/data/experiments/evolution.ts` 跨学段实验；可视化：等位基因频率随世代曲线。
- **验收**：同 D，三命令全绿且测试稳定。

---

## 阶段 F — 分步讲解 + edge-tts 双声（最后做）

> 参考 `../mathviz/client/docs/narration-skill.md` 的整套 SOP（口播稿 → 场景驱动 → 预生成 mp3 → manifest）。

- F1 讲解数据模型 + 由实验数据自动派生大纲（生物版，引擎驱动现象描述）。
- F2 讲解播放器（字幕 + 上/下一步 + 倍速 + 晓晓♀/云希♂ 双声切换）。
- F3 TTS 预生成脚本（edge-tts 两套音色，文件名用稳定哈希，manifest 带时长）。
- F4 接入实验台右栏，与 AI 导师并列。
- **验收**：三命令全绿；至少一个实验有完整双声讲解可播放。

---

## 全局完成定义（Definition of Done）

每个 task 完成当且仅当：① `npm run test` 全绿且新增引擎/probe 有断言；② `npm run typecheck` 0 错；
③ `npm run lint` 无新增错误；④ 不违反 [AGENTS.md](./AGENTS.md) 任一不变量；
⑤（若已 `git init`）一个 task 一个 commit，如 `feat(ecology): 逻辑斯蒂与 LV 引擎 + 测试`。

## 执行顺序

`A1 → A2 → A3 → B1 → B2 → B3 → C1 → C2 → C3 → D1 → D2 → D3 → D4 → E → F`

计划与实际代码冲突时，**以 AGENTS.md 的不变量为准**，并在 commit 说明里记录偏差。
**细胞 / 结构模型图由用户另行提供，Codex 只做图片占位与交互壳，不自行生成教学插图。**
