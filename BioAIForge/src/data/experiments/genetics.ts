// 遗传类实验（首批纵切：初中 → 高中 → 大学 → 专业）
// 演示「一个引擎，四种深度」——同一套 genetics 引擎，各学段暴露不同的可验证比值。
import {
  ExperimentCategory as C,
  ExperimentDifficulty as D,
  ExperimentStage as S,
} from "@/server/experiment/types";
import type { ExperimentSeed } from "./types";

export const geneticsExperiments: ExperimentSeed[] = [
  // —— 初中：性状的显隐性概念 ——
  {
    slug: "dominant-recessive-intro",
    title: "显性与隐性性状",
    description:
      "用豌豆的高茎与矮茎认识显性、隐性性状：杂合子表现显性，隐性性状只在纯合时显现。",
    category: C.GENETICS,
    stage: S.JUNIOR,
    difficulty: D.EASY,
    reagents: ["高茎豌豆（DD）", "矮茎豌豆（dd）"],
    apparatus: ["性状记录卡", "遗传图解"],
    objectives: ["区分显性与隐性性状", "理解杂合子的表现", "认识基因与性状的关系"],
    estimatedMinutes: 20,
    probe: { kind: "genetics", parents: ["Dd", "Dd"], expect: { phenotypeRatio: "3:1" } },
  },
  // —— 高中：分离定律（一对相对性状） ——
  {
    slug: "mendel-segregation",
    title: "孟德尔分离定律",
    description:
      "豌豆一对相对性状的杂交与自交，用 Punnett 方格推导 F₂ 代 3:1 的表现型分离比。",
    category: C.GENETICS,
    stage: S.SENIOR,
    difficulty: D.MEDIUM,
    reagents: ["F₁ 杂合豌豆（Dd）"],
    apparatus: ["Punnett 方格", "统计表"],
    objectives: ["理解分离定律", "用 Punnett 方格推导后代", "解释 3:1 与 1:2:1"],
    estimatedMinutes: 30,
    probe: {
      kind: "genetics",
      parents: ["Dd", "Dd"],
      expect: { phenotypeRatio: "3:1", genotypeRatio: "2:1:1" },
    },
  },
  // —— 高中：自由组合定律（两对相对性状） ——
  {
    slug: "mendel-independent-assortment",
    title: "孟德尔自由组合定律",
    description:
      "两对相对性状（粒形与粒色）的双杂合自交，推导 F₂ 代 9:3:3:1 的表现型比。",
    category: C.GENETICS,
    stage: S.SENIOR,
    difficulty: D.HARD,
    reagents: ["双杂合豌豆（YyRr）"],
    apparatus: ["Punnett 方格（16 格）", "统计表"],
    objectives: ["理解自由组合定律", "推导双因子杂交", "解释 9:3:3:1"],
    estimatedMinutes: 40,
    probe: { kind: "genetics", parents: ["YyRr", "YyRr"], expect: { phenotypeRatio: "9:3:3:1" } },
  },
  // —— 高中：测交验证 ——
  {
    slug: "test-cross",
    title: "测交验证基因型",
    description:
      "用隐性纯合子与待测个体杂交，依后代是否出现性状分离判断待测个体的基因型。",
    category: C.GENETICS,
    stage: S.SENIOR,
    difficulty: D.MEDIUM,
    reagents: ["待测个体（Dd）", "隐性纯合子（dd）"],
    apparatus: ["Punnett 方格", "统计表"],
    objectives: ["理解测交原理", "由后代比推断亲本基因型", "解释 1:1"],
    estimatedMinutes: 25,
    probe: { kind: "genetics", parents: ["Dd", "dd"], expect: { phenotypeRatio: "1:1" } },
  },
  // —— 大学：群体遗传 / 哈代-温伯格平衡 ——
  {
    slug: "hardy-weinberg",
    title: "哈代-温伯格平衡",
    description:
      "理想群体中等位基因频率世代不变：由 p、q 推导 p²+2pq+q² 的基因型频率分布。",
    category: C.GENETICS,
    stage: S.COLLEGE,
    difficulty: D.MEDIUM,
    reagents: ["群体等位基因频率数据"],
    apparatus: ["频率计算器", "基因型频率图"],
    objectives: ["理解 HW 平衡的五个前提", "由等位基因频率算基因型频率", "判断群体是否平衡"],
    estimatedMinutes: 40,
  },
  // —— 大学：连锁与互换 ——
  {
    slug: "linkage-recombination",
    title: "连锁与互换",
    description:
      "位于同一染色体的基因连锁遗传，减数分裂的交叉互换产生重组型，由重组率估算图距。",
    category: C.GENETICS,
    stage: S.COLLEGE,
    difficulty: D.HARD,
    reagents: ["果蝇双杂合个体", "测交后代计数"],
    apparatus: ["染色体图", "重组率计算表"],
    objectives: ["区分连锁与自由组合", "由重组型频率算重组率", "构建基因连锁图"],
    estimatedMinutes: 45,
  },
  // —— 专业：数量遗传 / QTL ——
  {
    slug: "qtl-mapping",
    title: "数量性状与 QTL 定位",
    description:
      "数量性状受多基因与环境共同影响，借助分子标记与统计模型定位数量性状基因座（QTL）。",
    category: C.GENETICS,
    stage: S.PRO,
    difficulty: D.HARD,
    reagents: ["分离群体表型数据", "分子标记基因型数据"],
    apparatus: ["连锁图谱", "QTL 定位软件", "LOD 值曲线"],
    objectives: ["理解数量性状的遗传基础", "掌握 QTL 定位原理", "解读 LOD 显著性"],
    estimatedMinutes: 60,
  },
  // —— 专业：全基因组关联分析 ——
  {
    slug: "gwas-intro",
    title: "全基因组关联分析（GWAS）",
    description:
      "在群体水平扫描全基因组 SNP 与表型的关联，用曼哈顿图识别显著位点并解读连锁不平衡。",
    category: C.GENETICS,
    stage: S.PRO,
    difficulty: D.HARD,
    reagents: ["大样本基因型矩阵", "表型 / 协变量数据"],
    apparatus: ["曼哈顿图", "QQ 图", "关联分析流程"],
    objectives: ["理解 GWAS 设计与混杂校正", "解读曼哈顿图与显著阈值", "认识连锁不平衡"],
    estimatedMinutes: 60,
  },
];
