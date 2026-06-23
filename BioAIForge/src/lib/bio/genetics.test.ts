// 遗传引擎单元测试：验证孟德尔规律的确定性产出。
// 引擎是事实来源，这里断言其规律正确。
import { describe, expect, it } from "vitest";
import { cross, gametes, phenotypeOf, hardyWeinberg } from "./genetics";

describe("配子生成", () => {
  it("杂合单基因产生两种配子", () => {
    expect(gametes("Aa").sort()).toEqual(["A", "a"]);
  });

  it("纯合基因产生两个相同配子（保证频率正确）", () => {
    expect(gametes("AA")).toEqual(["A", "A"]);
  });

  it("双杂合产生四种配子", () => {
    expect(gametes("AaBb").sort()).toEqual(["AB", "Ab", "aB", "ab"]);
  });
});

describe("表现型判定", () => {
  it("含显性等位基因即显显性", () => {
    expect(phenotypeOf("Aa")).toBe("A");
    expect(phenotypeOf("AA")).toBe("A");
  });
  it("纯合隐性显隐性", () => {
    expect(phenotypeOf("aa")).toBe("a");
  });
  it("多基因座逐位判定", () => {
    expect(phenotypeOf("AaBb")).toBe("AB");
    expect(phenotypeOf("Aabb")).toBe("Ab");
  });
});

describe("孟德尔杂交规律", () => {
  it("一对相对性状自交 Aa×Aa → 表现型 3:1，基因型 1:2:1", () => {
    const r = cross("Aa", "Aa");
    expect(r.phenotypeRatio).toBe("3:1");
    expect(r.genotypes["Aa"]).toBe(2);
    expect(r.genotypes["AA"]).toBe(1);
    expect(r.genotypes["aa"]).toBe(1);
  });

  it("自由组合 AaBb×AaBb → 表现型 9:3:3:1", () => {
    expect(cross("AaBb", "AaBb").phenotypeRatio).toBe("9:3:3:1");
  });

  it("测交 Aa×aa → 表现型 1:1", () => {
    expect(cross("Aa", "aa").phenotypeRatio).toBe("1:1");
  });

  it("纯合亲本 AA×aa → 子一代全显性（比 1）", () => {
    const r = cross("AA", "aa");
    expect(r.phenotypeRatio).toBe("1");
    expect(r.genotypes["Aa"]).toBe(4);
  });
});

describe("哈代-温伯格平衡", () => {
  it("p=0.6 时基因型频率为 0.36 / 0.48 / 0.16", () => {
    const hw = hardyWeinberg(0.6);
    expect(hw.AA).toBeCloseTo(0.36, 5);
    expect(hw.Aa).toBeCloseTo(0.48, 5);
    expect(hw.aa).toBeCloseTo(0.16, 5);
  });

  it("三种基因型频率之和为 1", () => {
    const hw = hardyWeinberg(0.3);
    expect(hw.AA + hw.Aa + hw.aa).toBeCloseTo(1, 6);
  });
});
