// 实验分类/学段/难度的中文显示标签，供卡片、筛选器与详情页共用
import {
  ExperimentCategory,
  ExperimentDifficulty,
  ExperimentStage,
} from "@/server/experiment/types";
import type {
  ExperimentCategory as Category,
  ExperimentDifficulty as Difficulty,
  ExperimentStage as Stage,
} from "@/server/experiment/types";

export const CATEGORY_LABELS: Record<Category, string> = {
  [ExperimentCategory.GENETICS]: "遗传",
  [ExperimentCategory.ECOLOGY]: "生态",
  [ExperimentCategory.EVOLUTION]: "进化",
  [ExperimentCategory.BIOCHEM]: "生化代谢",
  [ExperimentCategory.MOLECULAR]: "分子生物",
  [ExperimentCategory.CELL_PHYSIO]: "细胞与生理",
};

export const STAGE_LABELS: Record<Stage, string> = {
  [ExperimentStage.JUNIOR]: "初中",
  [ExperimentStage.SENIOR]: "高中",
  [ExperimentStage.COLLEGE]: "大学",
  [ExperimentStage.PRO]: "专业",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  [ExperimentDifficulty.EASY]: "入门",
  [ExperimentDifficulty.MEDIUM]: "进阶",
  [ExperimentDifficulty.HARD]: "挑战",
};

// 用于渲染筛选器选项的有序列表
export const CATEGORY_OPTIONS = Object.values(ExperimentCategory);
export const STAGE_OPTIONS = Object.values(ExperimentStage);
export const DIFFICULTY_OPTIONS = Object.values(ExperimentDifficulty);
