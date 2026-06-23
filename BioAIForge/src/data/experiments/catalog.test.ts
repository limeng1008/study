// 实验目录数据驱动测试
// 遍历全部实验，逐一验证：
//  1) slug 唯一、字段完整、分类/学段/难度合法
//  2) 材料/工具/目标均非空
//  3) 凡带 probe 的实验交由 probe.test 校验其模型产出
// 这保证「每个实验在系统里字段齐备、模型可验证」，是实验库的质量闸门。
import { describe, expect, it } from "vitest";
import { allExperiments } from "@/data/experiments";
import {
  ExperimentCategory,
  ExperimentDifficulty,
  ExperimentStage,
} from "@/server/experiment/types";

const CATEGORIES = Object.values(ExperimentCategory);
const STAGES = Object.values(ExperimentStage);
const DIFFICULTIES = Object.values(ExperimentDifficulty);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("实验目录 - 规模与唯一性", () => {
  it("首批纵切至少包含若干实验", () => {
    // 起步规模较小，随主题扩展逐步提高该门槛
    expect(allExperiments.length).toBeGreaterThanOrEqual(6);
  });

  it("所有 slug 唯一且符合 kebab-case", () => {
    const slugs = allExperiments.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(SLUG_RE);
  });

  it("覆盖初中→专业全部四个学段", () => {
    const stages = new Set(allExperiments.map((e) => e.stage));
    for (const s of STAGES) expect(stages.has(s)).toBe(true);
  });
});

describe.each(allExperiments.map((e) => [e.slug, e] as const))(
  "实验字段完整性 - %s",
  (_slug, exp) => {
    it("标题与描述非空", () => {
      expect(exp.title.trim().length).toBeGreaterThan(0);
      expect(exp.description.trim().length).toBeGreaterThan(0);
    });

    it("分类/学段/难度合法", () => {
      expect(CATEGORIES).toContain(exp.category);
      expect(STAGES).toContain(exp.stage);
      expect(DIFFICULTIES).toContain(exp.difficulty);
    });

    it("材料/工具/目标均非空数组", () => {
      expect(exp.reagents.length).toBeGreaterThan(0);
      expect(exp.apparatus.length).toBeGreaterThan(0);
      expect(exp.objectives.length).toBeGreaterThan(0);
    });

    it("预计时长为正整数", () => {
      expect(Number.isInteger(exp.estimatedMinutes)).toBe(true);
      expect(exp.estimatedMinutes).toBeGreaterThan(0);
    });
  },
);
