"use client";
// 공유 요소 전환 — 목록의 카드가 그대로 커져 상세가 된다. 바탕·아이콘·제목이 각자 제자리로 이어진다(motion layoutId).
// 모서리는 style 로 줘야 motion 이 크기 변화 중에도 둥근 정도를 보정한다. 줄인 움직임에서는 교차 페이드.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

const CARDS = [
  { id: "a", name: "생활비", amount: "1,240,000원", hue: "var(--primary)" },
  { id: "b", name: "여행", amount: "380,000원", hue: "var(--chart-2)" },
  { id: "c", name: "비상금", amount: "2,000,000원", hue: "var(--chart-5)" },
];
const spring = { type: "spring" as const, visualDuration: 0.35, bounce: 0.15 };

export default function SharedCard() {
  const [open, setOpen] = React.useState<string | null>(null);
  const card = CARDS.find((c) => c.id === open);
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-lg border bg-background p-4">
        <ul className="space-y-2">
          {CARDS.map((c) => (
            <li key={c.id}>
              <motion.button layoutId={`bg-${c.id}`} onClick={() => setOpen(c.id)} className="flex w-full items-center gap-3 bg-card p-3 text-left shadow-sm" style={{ borderRadius: 14 }}>
                <motion.span layoutId={`icon-${c.id}`} className="size-9 shrink-0" style={{ background: c.hue, borderRadius: 10 }} />
                <motion.span layoutId={`name-${c.id}`} className="flex-1 text-sm font-medium">
                  {c.name}
                </motion.span>
                <motion.span layoutId={`amount-${c.id}`} className="text-sm tabular-nums text-muted-foreground">
                  {c.amount}
                </motion.span>
              </motion.button>
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {card && (
            <>
              <motion.div key="dim" className="absolute inset-0 bg-black/20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setOpen(null)} />
              <motion.div key="detail" layoutId={`bg-${card.id}`} role="dialog" aria-label={card.name} className="absolute inset-3 flex flex-col bg-card p-5 shadow-xl" style={{ borderRadius: 20 }}>
                <motion.span layoutId={`icon-${card.id}`} className="size-14" style={{ background: card.hue, borderRadius: 16 }} />
                <motion.span layoutId={`name-${card.id}`} className="mt-4 text-lg font-semibold">
                  {card.name}
                </motion.span>
                <motion.span layoutId={`amount-${card.id}`} className="text-2xl font-semibold tabular-nums">
                  {card.amount}
                </motion.span>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="mt-3 text-sm text-muted-foreground">
                  이번 달 사용 32%. 남은 금액은 다음 달로 넘어갑니다.
                </motion.p>
                <button onClick={() => setOpen(null)} className="mt-auto rounded-md border py-2 text-sm active:scale-[0.97]">
                  닫기
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
