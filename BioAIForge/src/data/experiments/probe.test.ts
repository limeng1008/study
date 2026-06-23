// 实验模型探针测试
// 对每个带 probe 的实验：把声明的亲本基因型送入遗传引擎，
// 断言引擎产出的比值与 probe.expect 一致。
// 这是「实验真能算对」的核心校验 —— 引擎是事实来源，probe 是该实验的契约。
import { describe, expect, it } from "vitest";
import { allExperiments } from "@/data/experiments";
import { cross } from "@/lib/bio/genetics";

const withProbe = allExperiments.filter((e) => e.probe);

describe("实验模型探针 - 覆盖率", () => {
  it("至少有一个实验声明了可验证的核心模型探针", () => {
    expect(withProbe.length).toBeGreaterThan(0);
  });
});

describe.each(withProbe.map((e) => [e.slug, e] as const))(
  "模型探针 - %s",
  (_slug, exp) => {
    const probe = exp.probe!;

    it("遗传引擎计算比值与探针声明一致", () => {
      // 当前仅遗传探针；后续主题在此按 probe.kind 分派到对应引擎
      expect(probe.kind).toBe("genetics");
      const r = cross(probe.parents[0], probe.parents[1]);
      const e = probe.expect;

      if (e.phenotypeRatio !== undefined)
        expect(r.phenotypeRatio).toBe(e.phenotypeRatio);
      if (e.genotypeRatio !== undefined)
        expect(r.genotypeRatio).toBe(e.genotypeRatio);
    });
  },
);
