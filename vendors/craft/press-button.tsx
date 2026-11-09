"use client";
// 버튼 누름 피드백 — 누르는 순간 0.97 로 살짝 줄어든다(Emil Kowalski "7 practical animation tips").
// 줄인 움직임에서는 크기 대신 배경 명도만 바뀐다.
import { motion, MotionConfig } from "motion/react";

const press = { scale: 0.97 };
const spring = { type: "spring" as const, stiffness: 550, damping: 30 };

export default function PressButton() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button whileTap={press} transition={spring} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground active:brightness-95">
          저장
        </motion.button>
        <motion.button whileTap={press} transition={spring} className="rounded-md border bg-background px-4 py-2 text-sm font-medium active:bg-accent">
          취소
        </motion.button>
        <button disabled className="rounded-md bg-muted px-4 py-2 text-sm text-muted-foreground">
          비활성(안 줄어듦)
        </button>
      </div>
    </MotionConfig>
  );
}
