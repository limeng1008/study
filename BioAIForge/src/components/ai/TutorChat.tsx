"use client";

// AI 导师对话面板：渲染对话气泡、输入框与流式打字效果，调用 /api/ai/tutor。
// 讲解播放器可经 tutorBus 投递「讲讲这一步」的提示，自动发起一次提问。
// 注：实验台可视化接入后，可再把舞台状态作为 labState 一并发送（当前留空）。
import { useCallback, useEffect, useRef, useState } from "react";
import { useTutorBus } from "./tutorBus";
import { useTutorStream, type ChatMessage } from "./useTutorStream";
import { TutorMarkdown } from "./TutorMarkdown";

export function TutorChat({ experimentSlug }: { experimentSlug: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const { send, streaming, error } = useTutorStream();
  const scrollRef = useRef<HTMLDivElement>(null);

  // 把累计的助手文本写入最后一条助手气泡
  const onDelta = useCallback((full: string) => {
    setMessages((prev) => {
      const next = [...prev];
      next[next.length - 1] = { role: "assistant", content: full };
      return next;
    });
  }, []);

  // 发送一条用户消息：先落用户气泡+空助手气泡，再发起流式请求
  const submit = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || streaming) return;
      const history: ChatMessage[] = [...messages, { role: "user", content }];
      setMessages([...history, { role: "assistant", content: "" }]);
      await send({ experimentSlug, messages: history, onDelta });
    },
    [messages, streaming, send, experimentSlug, onDelta],
  );

  // 订阅讲解播放器投递的提示，自动发起一次提问
  useEffect(() => {
    return useTutorBus.subscribe((state) => {
      if (!state.pending) return;
      const prompt = useTutorBus.getState().consume();
      if (prompt) void submit(prompt);
    });
  }, [submit]);

  // 新消息或流式增量时滚到底部
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  return (
    <div className="flex h-full flex-col gap-3 rounded-2xl border border-foreground/10 bg-surface/70 p-4 shadow-soft backdrop-blur-xl">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground/70">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-xs text-white">
          🤖
        </span>
        AI 实验导师
      </h2>

      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto pr-1"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <p className="text-xs text-foreground/40">
            随时向我提问实验原理、概念或解题思路。
          </p>
        )}
        {messages.map((m, i) => (
          <Bubble key={i} role={m.role} content={m.content} />
        ))}
        {error && (
          <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300">
            {error}
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
          setInput("");
        }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入你的问题…"
          className="min-w-0 flex-1 rounded-xl border border-foreground/15 bg-background/60 px-3 py-2 text-sm outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          className="rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 text-sm font-medium text-white shadow-soft transition-all hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-soft"
        >
          {streaming ? "回复中…" : "发送"}
        </button>
      </form>
    </div>
  );
}

// 单条对话气泡：用户右对齐（纯文本）、助手左对齐（Markdown 富文本渲染）；
// 空助手内容显示打字光标。
function Bubble({ role, content }: ChatMessage) {
  const isUser = role === "user";
  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-3.5 py-2 text-sm text-white shadow-soft">
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="max-w-[88%] rounded-2xl border border-foreground/10 bg-surface/80 px-3.5 py-2 text-sm text-foreground shadow-soft">
        {content ? (
          <TutorMarkdown content={content} />
        ) : (
          <span className="animate-pulse">▍</span>
        )}
      </div>
    </div>
  );
}
