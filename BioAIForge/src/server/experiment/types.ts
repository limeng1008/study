// 实验相关共享常量与类型
// SQLite 不支持原生 enum，集中在应用层约束 category/stage/difficulty 取值

// 实验分类（生物学分支）
export const ExperimentCategory = {
  GENETICS: "GENETICS", // 遗传
  ECOLOGY: "ECOLOGY", // 生态
  EVOLUTION: "EVOLUTION", // 进化
  BIOCHEM: "BIOCHEM", // 生化代谢
  MOLECULAR: "MOLECULAR", // 分子生物
  CELL_PHYSIO: "CELL_PHYSIO", // 细胞与生理
} as const;

export type ExperimentCategory =
  (typeof ExperimentCategory)[keyof typeof ExperimentCategory];

// 学段（核心维度：同一主题跨学段逐级加深）
export const ExperimentStage = {
  JUNIOR: "JUNIOR", // 初中
  SENIOR: "SENIOR", // 高中
  COLLEGE: "COLLEGE", // 大学
  PRO: "PRO", // 专业
} as const;

export type ExperimentStage =
  (typeof ExperimentStage)[keyof typeof ExperimentStage];

// 实验难度（与学段正交：同一学段内的相对难度）
export const ExperimentDifficulty = {
  EASY: "EASY",
  MEDIUM: "MEDIUM",
  HARD: "HARD",
} as const;

export type ExperimentDifficulty =
  (typeof ExperimentDifficulty)[keyof typeof ExperimentDifficulty];
