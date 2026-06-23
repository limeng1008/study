// 遗传引擎核心逻辑（纯函数，无副作用）
// 给定亲本基因型，按孟德尔规律推导后代的基因型 / 表现型分布与最简比。
// 被实验可视化与数据驱动测试共用——引擎是唯一事实来源。
//
// 约定：一个基因座用两个字符表示（如 "Aa"），同一字母大写=显性、小写=隐性；
// 多基因座直接拼接（如 "AaBb"）。完全显性、独立分配（自由组合）。

/** 一次杂交的结果 */
export interface CrossResult {
  /** 基因型 → 计数（未约分，反映 16/4 格里的频数） */
  genotypes: Record<string, number>;
  /** 表现型 → 计数 */
  phenotypes: Record<string, number>;
  /** 基因型最简比（降序），如 "1:2:1" */
  genotypeRatio: string;
  /** 表现型最简比（降序），如 "3:1"、"9:3:3:1" */
  phenotypeRatio: string;
}

/** 最大公约数（约分用） */
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** 把一个等位基因对规范化为「显性在前」，如 "aA" → "Aa"（大写 charCode 较小，升序即可） */
function normalizeLocus(a: string, b: string): string {
  return a < b ? a + b : b + a;
}

/** 拆分多基因座基因型为等位基因对数组，如 "AaBb" → ["Aa","Bb"] */
function splitLoci(genotype: string): string[] {
  const loci: string[] = [];
  for (let i = 0; i < genotype.length; i += 2) loci.push(genotype.slice(i, i + 2));
  return loci;
}

/** 把计数表化简为最简整数比（降序），如 [9,3,3,1] → "9:3:3:1" */
function ratioOf(counts: number[]): string {
  if (counts.length === 0) return "0";
  const g = counts.reduce((x, y) => gcd(x, y));
  return counts
    .map((n) => n / g)
    .sort((x, y) => y - x)
    .join(":");
}

/**
 * 配子：对每个基因座各取一个等位基因，做笛卡尔积。
 * 保留重复（如纯合 "AA" 产生两个相同配子），以保证后代频率正确。
 */
export function gametes(genotype: string): string[] {
  let combos = [""];
  for (const locus of splitLoci(genotype)) {
    const next: string[] = [];
    for (const c of combos) for (const allele of locus) next.push(c + allele);
    combos = next;
  }
  return combos;
}

/** 表现型：每个基因座只要含显性等位基因（大写）即显显性，否则显隐性 */
export function phenotypeOf(genotype: string): string {
  return splitLoci(genotype)
    .map((pair) => (/[A-Z]/.test(pair) ? pair.toUpperCase()[0] : pair.toLowerCase()[0]))
    .join("");
}

/**
 * 杂交主入口：给定两个亲本基因型（基因座数量、字母须一致），
 * 返回后代基因型 / 表现型分布与最简比。纯函数，不修改入参。
 */
export function cross(parent1: string, parent2: string): CrossResult {
  const g1 = gametes(parent1);
  const g2 = gametes(parent2);

  const genotypes: Record<string, number> = {};
  for (const a of g1) {
    for (const b of g2) {
      const geno = a
        .split("")
        .map((allele, i) => normalizeLocus(allele, b[i]))
        .join("");
      genotypes[geno] = (genotypes[geno] ?? 0) + 1;
    }
  }

  const phenotypes: Record<string, number> = {};
  for (const [geno, n] of Object.entries(genotypes)) {
    const phen = phenotypeOf(geno);
    phenotypes[phen] = (phenotypes[phen] ?? 0) + n;
  }

  return {
    genotypes,
    phenotypes,
    genotypeRatio: ratioOf(Object.values(genotypes)),
    phenotypeRatio: ratioOf(Object.values(phenotypes)),
  };
}

/** 哈代-温伯格平衡结果（大学群体遗传层） */
export interface HardyWeinbergResult {
  /** 显性等位基因频率 */
  p: number;
  /** 隐性等位基因频率 */
  q: number;
  /** 纯合显性基因型频率 p² */
  AA: number;
  /** 杂合基因型频率 2pq */
  Aa: number;
  /** 纯合隐性基因型频率 q² */
  aa: number;
}

/**
 * 哈代-温伯格平衡：给定显性等位基因频率 p（0~1），
 * 返回三种基因型的理论频率。理想群体下基因型频率 = p² + 2pq + q² = 1。
 */
export function hardyWeinberg(p: number): HardyWeinbergResult {
  const clamped = Math.max(0, Math.min(1, p));
  const q = 1 - clamped;
  return {
    p: clamped,
    q,
    AA: clamped * clamped,
    Aa: 2 * clamped * q,
    aa: q * q,
  };
}
