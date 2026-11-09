"use client";
// 높이가 바뀌는 트레이 — 한 상자 안에서 단계가 넘어가고, 내용 길이에 맞춰 높이가 스프링으로 바뀐다.
// 앞으로 가면 오른쪽에서, 뒤로 가면 왼쪽에서 20px 밀려 들어오며 흐림 2px 로 교차. 높이는 안쪽 요소를 재서 맞춘다.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

function useHeight<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [h, setH] = React.useState<number | "auto">("auto");
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setH(e.borderBoxSize[0].blockSize));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, h] as const;
}

const STEPS = [
  { title: "보낼 금액", body: <p className="text-3xl font-semibold tabular-nums">50,000원</p> },
  {
    title: "받는 사람",
    body: (
      <ul className="space-y-1.5 text-sm">
        {["김하늘 · 국민 123-45", "이도윤 · 신한 987-65", "박서연 · 카카오 3333-01"].map((t) => (
          <li key={t} className="rounded-md bg-muted px-3 py-2">
            {t}
          </li>
        ))}
      </ul>
    ),
  },
  { title: "확인", body: <p className="text-sm text-muted-foreground">김하늘님에게 50,000원을 보냅니다.</p> },
];

export default function HeightTray() {
  const [[step, dir], set] = React.useState([0, 0]);
  const go = (d: number) => set(([s]) => [Math.min(Math.max(s + d, 0), STEPS.length - 1), d]);
  const [ref, h] = useHeight<HTMLDivElement>();
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full max-w-xs rounded-2xl border bg-card shadow-lg">
        <motion.div animate={{ height: h }} transition={{ type: "spring", visualDuration: 0.3, bounce: 0.1 }} className="overflow-hidden">
          <div ref={ref} className="p-5">
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d * 20, opacity: 0, filter: "blur(2px)" }),
                  center: { x: 0, opacity: 1, filter: "blur(0px)" },
                  exit: (d: number) => ({ x: d * -20, opacity: 0, filter: "blur(2px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  {step + 1}/{STEPS.length} · {STEPS[step].title}
                </p>
                {STEPS[step].body}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        <div className="flex gap-2 border-t p-3">
          <button onClick={() => go(-1)} disabled={step === 0} className="flex-1 rounded-md border py-2 text-sm disabled:opacity-40 active:scale-[0.97]">
            이전
          </button>
          <button onClick={() => (step === STEPS.length - 1 ? set([0, -1]) : go(1))} className="flex-1 rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground active:scale-[0.97]">
            {step === STEPS.length - 1 ? "처음으로" : "다음"}
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
