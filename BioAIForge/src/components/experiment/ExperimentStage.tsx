// 实验可视化占位舞台
// 生物可视化（细胞模型 / 遗传图解 / 种群曲线等）尚未接入——此处先占位，
// 待各主题的可视化渲染器就位后替换。展示实验材料与工具，保持页面信息完整。

export function ExperimentStage({
  title,
  reagents,
  apparatus,
}: {
  title: string;
  reagents: string[];
  apparatus: string[];
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* 占位画布 */}
      <div className="relative flex min-h-[280px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-foreground/20 bg-gradient-to-b from-surface/40 to-brand-500/[0.04] p-8 text-center">
        <span className="text-4xl opacity-60" aria-hidden>
          🧬
        </span>
        <p className="text-sm font-medium text-foreground/70">
          「{title}」可视化建设中
        </p>
        <p className="max-w-sm text-xs leading-relaxed text-foreground/45">
          模型图（细胞模型 / 遗传图解 / 种群曲线…）将在此渲染。
          引擎与数据已就位，可先用右侧 AI 导师讲解原理。
        </p>
      </div>

      {/* 材料与工具 */}
      <div className="grid gap-3 sm:grid-cols-2">
        <InfoList title="实验材料" items={reagents} />
        <InfoList title="工具 / 模型" items={apparatus} />
      </div>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="flex flex-col gap-2 rounded-xl border border-foreground/10 bg-surface/50 p-4">
      <h3 className="text-xs font-semibold text-foreground/60">{title}</h3>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-foreground/12 bg-surface/70 px-2.5 py-1 text-xs text-foreground/70"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
