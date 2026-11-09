"use client";
// 숫자·가격 전환 — 자릿수마다 세로 숫자 줄이 굴러가며 바뀐다. 커지면 위로, 작아지면 아래로.
// 화면 읽기 프로그램은 aria-label 의 실제 값을 읽고, 굴러가는 부분은 숨긴다.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

const roll = { type: "spring" as const, visualDuration: 0.9, bounce: 0 };

function Digit({ d }: { d: number }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden leading-none">
      <motion.span className="absolute inset-x-0 top-0 flex flex-col" animate={{ y: `${-d}em` }} transition={roll}>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="h-[1em] text-center">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Rolling({ value }: { value: number }) {
  const parts = new Intl.NumberFormat("ko-KR").formatToParts(value);
  const chars = parts.flatMap((p) => p.value.split("").map((c) => ({ c, type: p.type })));
  return (
    <span aria-label={`${value.toLocaleString("ko-KR")}원`} className="inline-flex items-baseline tabular-nums">
      <span aria-hidden className="inline-flex">
        <AnimatePresence mode="popLayout" initial={false}>
          {chars.map((x, i) => {
            const k = chars.length - i; // 오른쪽부터 세어 자리 이름을 고정(자릿수가 늘어도 일의 자리는 그대로)
            return x.type === "integer" ? (
              <motion.span key={`d${k}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 0.45, ease: "easeOut" } }}>
                <Digit d={Number(x.c)} />
              </motion.span>
            ) : (
              <motion.span key={`s${k}`} layout className="leading-none">
                {x.c}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </span>
      <span aria-hidden className="ml-1 text-base text-muted-foreground">
        원
      </span>
    </span>
  );
}

export default function NumberRoll() {
  const [yearly, setYearly] = React.useState(false);
  const price = yearly ? 99000 : 9900;
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col items-center gap-4">
        <div className="inline-flex rounded-lg bg-muted p-1 text-sm">
          {["월간", "연간"].map((t, i) => (
            <button key={t} onClick={() => setYearly(i === 1)} className={`rounded-md px-3 py-1 transition-colors ${yearly === (i === 1) ? "bg-background font-medium shadow-sm" : "text-muted-foreground"}`}>
              {t}
            </button>
          ))}
        </div>
        <p className="text-4xl font-semibold">
          <Rolling value={price} />
        </p>
        <p className="text-xs text-muted-foreground">{yearly ? "연 1회 결제" : "매달 결제"}</p>
      </div>
    </MotionConfig>
  );
}
