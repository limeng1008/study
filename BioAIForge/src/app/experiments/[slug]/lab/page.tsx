import Link from "next/link";
import { notFound } from "next/navigation";
import { getExperimentBySlug } from "@/server/experiments/service";
import { ExperimentStage } from "@/components/experiment/ExperimentStage";
import { TutorChat } from "@/components/ai/TutorChat";

// 实验工作台页：加载实验配置（材料/工具），挂载可视化舞台 ExperimentStage。
// 当前可视化为占位（模型图待建），AI 导师可正常使用。
export default async function ExperimentLabPage({
  params,
}: {
  params: { slug: string };
}) {
  const experiment = await getExperimentBySlug(params.slug);
  if (!experiment) notFound();

  return (
    <main id="main" className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 animate-fade-up">
      <Link
        href={`/experiments/${experiment.slug}`}
        className="text-sm text-foreground/60 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
      >
        ← 返回实验详情
      </Link>

      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          {experiment.title} <span className="text-foreground/40">·</span>{" "}
          <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
            实验台
          </span>
        </h1>
        <p className="text-sm text-foreground/60">
          观察模型、调节参数、随时向右侧 AI 导师提问实验原理。
        </p>
      </header>

      {/* 左：可视化舞台（占位）；右：AI 导师对话侧边栏 */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-foreground/10 bg-surface/60 p-5 shadow-soft backdrop-blur">
          <ExperimentStage
            title={experiment.title}
            reagents={experiment.reagents}
            apparatus={experiment.apparatus}
          />
        </div>
        <div className="flex flex-col gap-6">
          <div className="h-[460px]">
            <TutorChat experimentSlug={experiment.slug} />
          </div>
        </div>
      </div>
    </main>
  );
}
