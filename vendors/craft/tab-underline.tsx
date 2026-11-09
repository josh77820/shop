"use client";
// 탭 하이라이트 이동 — 밑줄 하나가 선택된 탭으로 미끄러진다(motion layoutId).
// 마우스를 올린 탭에는 옅은 배경이 따라다니고, 줄을 벗어나면 사라진다. 화살표 키로도 이동.
import * as React from "react";
import { motion, AnimatePresence, LayoutGroup, MotionConfig } from "motion/react";

const TABS = ["개요", "활동", "설정", "결제"];
const spring = { type: "spring" as const, visualDuration: 0.3, bounce: 0.2 };

export default function TabUnderline() {
  const [on, setOn] = React.useState(0);
  const [hover, setHover] = React.useState<number | null>(null);
  const id = React.useId();
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (on + d + TABS.length) % TABS.length;
    setOn(n);
    (e.currentTarget.children[n] as HTMLElement)?.focus();
  };
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <LayoutGroup id={id}>
        <div role="tablist" onKeyDown={key} onMouseLeave={() => setHover(null)} className="relative flex border-b">
          {TABS.map((t, i) => (
            <button
              key={t}
              role="tab"
              aria-selected={on === i}
              tabIndex={on === i ? 0 : -1}
              onClick={() => setOn(i)}
              onMouseEnter={() => setHover(i)}
              className={`relative px-4 py-2.5 text-sm outline-none transition-colors ${on === i ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <AnimatePresence>
                {hover === i && (
                  <motion.span
                    layoutId="hover"
                    className="absolute inset-x-1 inset-y-1 -z-0 rounded-md bg-accent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  />
                )}
              </AnimatePresence>
              <span className="relative">{t}</span>
              {on === i && <motion.span layoutId="underline" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
