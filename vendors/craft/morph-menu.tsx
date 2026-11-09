"use client";
// 모핑 드롭다운 메뉴 — 메뉴 사이를 옮겨 다니면 상자가 닫혔다 열리지 않고 한 장이 크기·위치만 바꾼다.
// 내용은 마우스가 온 반대쪽에서 20px 밀려 들어온다. 열림 50ms·닫힘 150ms 지연으로 스치는 마우스는 무시.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

const MENUS = [
  { label: "제품", items: [["분석", "쓰임을 한눈에"], ["자동화", "반복 일을 규칙으로"], ["보고서", "매주 받아 보기"], ["연동", "쓰던 도구와 잇기"]] },
  { label: "자료", items: [["가이드", "처음 시작하기"], ["변경 기록", "새로 나온 것"]] },
  { label: "회사", items: [["소개", "만드는 사람들"], ["채용", "함께 일하기"], ["문의", "영업팀과 이야기"]] },
];
const box = { type: "spring" as const, visualDuration: 0.25, bounce: 0 };

export default function MorphMenu() {
  const [active, setActive] = React.useState<number | null>(null);
  const [dir, setDir] = React.useState(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const later = (fn: () => void, ms: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };
  const enter = (i: number) =>
    later(() => {
      setDir(active === null ? 0 : Math.sign(i - active));
      setActive(i);
    }, 50);

  return (
    <MotionConfig reducedMotion="user">
      <nav className="relative flex h-64 w-full justify-center pt-2" onMouseLeave={() => later(() => setActive(null), 150)}>
        <ul className="flex h-10 gap-1 rounded-full border bg-card px-1 py-1">
          {MENUS.map((m, i) => (
            <li key={m.label}>
              <button
                onMouseEnter={() => enter(i)}
                onFocus={() => enter(i)}
                aria-expanded={active === i}
                className={`h-full rounded-full px-4 text-sm transition-colors ${active === i ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {m.label}
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="box"
              className="absolute top-14 overflow-hidden border bg-popover text-popover-foreground shadow-xl"
              style={{ borderRadius: 14, left: "50%", x: "-50%" }}
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
              transition={box}
              onMouseEnter={() => timer.current && clearTimeout(timer.current)}
              layout
            >
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.ul
                  key={active}
                  custom={dir}
                  layout="position"
                  variants={{
                    enter: (d: number) => ({ x: d * 20, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d: number) => ({ x: d * -20, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.125, ease: "linear" }}
                  className={`grid gap-1 p-2 ${MENUS[active].items.length > 3 ? "w-[420px] grid-cols-2" : "w-[240px]"}`}
                >
                  {MENUS[active].items.map(([t, d]) => (
                    <li key={t}>
                      <a href="#" onClick={(e) => e.preventDefault()} className="block rounded-lg px-3 py-2 transition-colors hover:bg-accent">
                        <span className="block text-sm font-medium">{t}</span>
                        <span className="block text-xs text-muted-foreground">{d}</span>
                      </a>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </MotionConfig>
  );
}
