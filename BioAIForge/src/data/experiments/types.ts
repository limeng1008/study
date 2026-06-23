// 实验目录数据类型
// 每个实验是纯数据：既用于写入数据库（seed），也用于数据驱动测试。
// probe 描述该实验"核心模型"的可验证特征：把声明的输入送入对应生物引擎，
// 断言产出的比值 / 结果与 expect 一致 —— 这保证每个实验在系统里"真能算对"。
import type {
  ExperimentCategory,
  ExperimentDifficulty,
  ExperimentStage,
} from "@/server/experiment/types";

/** 遗传杂交探针的预期产出（仅声明关心的维度，未声明的不校验） */
export interface GeneticsExpectation {
  /** 表现型最简比，如 "3:1"、"9:3:3:1" */
  phenotypeRatio?: string;
  /** 基因型最简比，如 "1:2:1" */
  genotypeRatio?: string;
}

/** 核心遗传探针：把亲本基因型送入 cross() 引擎，断言后代比值 */
export interface GeneticsProbe {
  kind: "genetics";
  /** 亲本基因型，如 ["Aa","Aa"] */
  parents: [string, string];
  /** 预期产出 */
  expect: GeneticsExpectation;
}

/** 核心模型探针（当前覆盖遗传；后续可加生态 / 生化等变体的联合类型） */
export type ModelProbe = GeneticsProbe;

/** 一条实验的完整定义 */
export interface ExperimentSeed {
  slug: string;
  title: string;
  description: string;
  category: ExperimentCategory;
  /** 学段：初中 / 高中 / 大学 / 专业 */
  stage: ExperimentStage;
  difficulty: ExperimentDifficulty;
  /** 实验材料（生物样本 / 制片 / 数据集等，字段名沿用通用语义） */
  reagents: string[];
  /** 工具与模型（显微镜 / Punnett 方格 / 软件等） */
  apparatus: string[];
  objectives: string[];
  estimatedMinutes: number;
  /** 核心模型探针；纯观察 / 概念类实验可省略（无可验证模型） */
  probe?: ModelProbe;
}
