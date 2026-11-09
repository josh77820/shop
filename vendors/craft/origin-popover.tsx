"use client";
// 원점 인식 팝오버·툴팁 — 메뉴는 누른 버튼 쪽에서 0.93 → 1 로 "나온다"(scale 0 에서 시작하지 않음).
// 툴팁은 무리 중 첫 번째만 기다리고(500ms), 바로 옆으로 옮기면 기다림 없이 뜬다. 길이 125ms ease-out.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

const ease = { duration: 0.125, ease: "easeOut" as const };

export default function OriginPopover() {
  const [menu, setMenu] = React.useState(false);
  const [tip, setTip] = React.useState<string | null>(null);
  const [instant, setInstant] = React.useState(false);
  const wait = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const warm = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (k: string) => {
    if (warm.current) clearTimeout(warm.current);
    if (wait.current) clearTimeout(wait.current);
    if (instant || tip) {
      setInstant(true);
      setTip(k);
    } else wait.current = setTimeout(() => setTip(k), 500);
  };
  const hide = () => {
    if (wait.current) clearTimeout(wait.current);
    setTip(null);
    warm.current = setTimeout(() => setInstant(false), 300); // 잠깐 안에 다시 오면 바로 뜸
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-56 w-full items-start justify-center gap-10 pt-16">
        <div className="relative">
          <button onClick={() => setMenu((m) => !m)} aria-expanded={menu} className="rounded-md border bg-background px-3 py-1.5 text-sm active:scale-[0.97]">
            정렬 ▾
          </button>
          <AnimatePresence>
            {menu && (
              <motion.ul
                role="menu"
                className="absolute left-0 top-10 z-10 w-36 rounded-lg border bg-popover p-1 text-sm shadow-lg"
                style={{ transformOrigin: "top left" }}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={ease}
              >
                {["최신순", "이름순", "크기순"].map((t) => (
                  <li key={t}>
                    <button role="menuitem" onClick={() => setMenu(false)} className="w-full rounded-md px-2 py-1.5 text-left hover:bg-accent">
                      {t}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <div className="flex gap-1 rounded-lg border bg-card p-1">
          {["굵게", "기울임", "밑줄", "링크"].map((k) => (
            <span key={k} className="relative">
              <button onMouseEnter={() => show(k)} onMouseLeave={hide} onFocus={() => show(k)} onBlur={hide} aria-label={k} className="grid size-8 place-items-center rounded-md text-sm hover:bg-accent">
                {k[0]}
              </button>
              <AnimatePresence>
                {tip === k && (
                  <motion.span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background"
                    style={{ transformOrigin: "bottom center" }}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={instant ? { duration: 0 } : ease}
                  >
                    {k}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
