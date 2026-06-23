// 实验目录聚合入口
// 合并各主题批次文件，导出全部实验列表。批次文件每个不超过 ~100 行，便于维护。
// 当前为首批纵切（遗传）；后续加生态 / 进化 / 生化等主题时在此追加。
import type { ExperimentSeed } from "./types";
import { geneticsExperiments } from "./genetics";

export const allExperiments: ExperimentSeed[] = [...geneticsExperiments];

export type { ExperimentSeed, ModelProbe, GeneticsProbe } from "./types";
