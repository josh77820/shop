"use client";
// 로딩 → 완료 상태 전환 — 빠른 요청은 로딩 표시 없이 끝나고(150ms 안), 한 번 보인 로딩은 최소 400ms 유지.
// 글자는 위로 8px + 흐림 2px 로 교차하고, 버튼 폭은 layout 으로 부드럽게 바뀐다. 완료 체크는 선을 그리듯 나타남.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

type State = "idle" | "loading" | "success";
const SHOW_AFTER = 150;
const MIN_SHOWN = 400;

function useAsync(ms: number) {
  const [state, setState] = React.useState<State>("idle");
  const run = async () => {
    let shownAt = 0;
    const show = setTimeout(() => {
      shownAt = Date.now();
      setState("loading");
    }, SHOW_AFTER);
    await new Promise((r) => setTimeout(r, ms)); // 실제로는 요청
    clearTimeout(show);
    if (shownAt) await new Promise((r) => setTimeout(r, Math.max(0, MIN_SHOWN - (Date.now() - shownAt))));
    setState("success");
    setTimeout(() => setState("idle"), 1500);
  };
  return { state, run };
}

const swap = {
  initial: { opacity: 0, y: 8, filter: "blur(2px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, filter: "blur(2px)" },
  transition: { duration: 0.2, ease: "easeOut" as const },
};

function AsyncButton({ ms, label }: { ms: number; label: string }) {
  const { state, run } = useAsync(ms);
  return (
    <motion.button
      layout
      onClick={() => state === "idle" && run()}
      aria-busy={state === "loading"}
      className="relative flex h-10 items-center justify-center overflow-hidden bg-primary px-4 text-sm font-medium text-primary-foreground"
      style={{ borderRadius: 8 }}
      transition={{ type: "spring", visualDuration: 0.25, bounce: 0 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={state} {...swap} className="flex items-center gap-2 whitespace-nowrap">
          {state === "idle" && label}
          {state === "loading" && (
            <>
              <span className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />
              보내는 중
            </>
          )}
          {state === "success" && (
            <>
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <motion.path d="M3 8.5l3 3 7-7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, ease: "easeOut" }} />
              </svg>
              보냄
            </>
          )}
        </motion.span>
      </AnimatePresence>
      <span role="status" className="sr-only">
        {state === "success" ? "보냈습니다" : ""}
      </span>
    </motion.button>
  );
}

export default function AsyncButtons() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col items-center gap-3">
        <AsyncButton ms={100} label="빠른 요청 (0.1초)" />
        <AsyncButton ms={1500} label="느린 요청 (1.5초)" />
        <p className="text-xs text-muted-foreground">빠른 요청은 로딩 표시 없이 바로 완료</p>
      </div>
    </MotionConfig>
  );
}
