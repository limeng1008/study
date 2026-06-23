import { NextResponse } from "next/server";
import { listExperiments } from "@/server/experiments/service";
import {
  ExperimentCategory,
  ExperimentStage,
  ExperimentDifficulty,
} from "@/server/experiment/types";
import type {
  ExperimentCategory as Category,
  ExperimentStage as Stage,
  ExperimentDifficulty as Difficulty,
} from "@/server/experiment/types";

// 仅当取值属于合法枚举时才作为过滤条件，否则忽略
function asCategory(value: string | null): Category | undefined {
  return value && value in ExperimentCategory ? (value as Category) : undefined;
}

function asStage(value: string | null): Stage | undefined {
  return value && value in ExperimentStage ? (value as Stage) : undefined;
}

function asDifficulty(value: string | null): Difficulty | undefined {
  return value && value in ExperimentDifficulty
    ? (value as Difficulty)
    : undefined;
}

// GET /api/experiments —— 支持 category / stage / difficulty / q(title 模糊) 过滤
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || undefined;

  const experiments = await listExperiments({
    category: asCategory(searchParams.get("category")),
    stage: asStage(searchParams.get("stage")),
    difficulty: asDifficulty(searchParams.get("difficulty")),
    q,
  });

  return NextResponse.json(experiments);
}
