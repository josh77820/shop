"use client";
// 토스트 쌓임 — 여러 개가 와도 카드 더미처럼 접히고, 마우스를 올리면 펼쳐진다.
// 수치는 Sonner(MIT) 공개 소스에서 확인한 값: 보이는 수 3, 간격 14px, 수명 4초, 이동 400ms, 장마다 5% 작게.
// 마우스를 올린 동안과 탭이 가려진 동안에는 시간이 멈춘다. 아래로 끌어 닫을 수 있다.
import * as React from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

type Toast = { id: number; title: string; body: string };
const VISIBLE = 3;
const GAP = 14;
const LIFE = 4000;
const MSGS = [
  { title: "저장됨", body: "변경 내용을 저장했습니다" },
  { title: "초대 보냄", body: "팀원 2명에게 초대를 보냈습니다" },
  { title: "복사됨", body: "링크를 클립보드에 복사했습니다" },
  { title: "업로드 끝", body: "파일 3개를 올렸습니다" },
];

export default function ToastStack() {
  const [list, setList] = React.useState<Toast[]>([]);
  const [expanded, setExpanded] = React.useState(false);
  const [heights, setHeights] = React.useState<Record<number, number>>({});
  const seq = React.useRef(0);

  const add = () => {
    const m = MSGS[seq.current % MSGS.length];
    setList((l) => [{ id: ++seq.current, ...m }, ...l]);
  };
  const remove = React.useCallback((id: number) => setList((l) => l.filter((t) => t.id !== id)), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-72 w-full overflow-hidden rounded-lg border bg-background">
        <button onClick={add} className="absolute left-4 top-4 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground active:scale-[0.97]">
          토스트 띄우기
        </button>
        <ol
          aria-live="polite"
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          className="absolute bottom-4 right-4 w-[min(320px,calc(100%-2rem))]"
        >
          <AnimatePresence initial={false}>
            {list.map((t, i) => {
              const front = heights[list[0]?.id] ?? 64;
              const before = list.slice(0, i).reduce((a, x) => a + (heights[x.id] ?? 64), 0);
              const y = expanded ? -(before + i * GAP) : -i * GAP;
              const hidden = i >= VISIBLE;
              return (
                <ToastItem
                  key={t.id}
                  t={t}
                  index={i}
                  y={y}
                  scale={expanded ? 1 : 1 - i * 0.05}
                  collapsedHeight={!expanded && i > 0 ? front : undefined}
                  hidden={hidden}
                  paused={expanded}
                  onHeight={(h) => setHeights((m) => (m[t.id] === h ? m : { ...m, [t.id]: h }))}
                  onDone={remove}
                />
              );
            })}
          </AnimatePresence>
        </ol>
      </div>
    </MotionConfig>
  );
}

function ToastItem(props: {
  t: Toast;
  index: number;
  y: number;
  scale: number;
  collapsedHeight?: number;
  hidden: boolean;
  paused: boolean;
  onHeight: (h: number) => void;
  onDone: (id: number) => void;
}) {
  const { t, index, y, scale, collapsedHeight, hidden, paused, onHeight, onDone } = props;
  const ref = React.useRef<HTMLDivElement>(null);
  const left = React.useRef(LIFE);

  React.useLayoutEffect(() => {
    if (ref.current) onHeight(ref.current.offsetHeight);
  }, [onHeight]);

  // 남은 시간: 펼쳐 둔 동안·탭이 가려진 동안 멈춤
  React.useEffect(() => {
    if (paused) return;
    let start = Date.now();
    let timer = setTimeout(() => onDone(t.id), left.current);
    const vis = () => {
      if (document.hidden) {
        clearTimeout(timer);
        left.current -= Date.now() - start;
      } else {
        start = Date.now();
        timer = setTimeout(() => onDone(t.id), left.current);
      }
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearTimeout(timer);
      left.current -= Date.now() - start;
      document.removeEventListener("visibilitychange", vis);
    };
  }, [paused, t.id, onDone]);

  return (
    <motion.li
      layout={false}
      className="absolute bottom-0 right-0 w-full list-none"
      style={{ zIndex: 100 - index, transformOrigin: "bottom center" }}
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y, scale, opacity: hidden ? 0 : 1 }}
      exit={{ y: index === 0 ? "-30%" : "40%", opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.05, bottom: 0.8 }}
      onDragEnd={(_, info) => (info.offset.y > 45 || info.velocity.y > 110) && onDone(t.id)}
    >
      <motion.div
        ref={ref}
        animate={{ height: collapsedHeight ?? "auto" }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden rounded-lg border bg-popover px-4 py-3 text-popover-foreground shadow-lg"
      >
        <motion.div animate={{ opacity: collapsedHeight ? 0 : 1 }} transition={{ duration: 0.2 }}>
          <p className="text-sm font-medium">{t.title}</p>
          <p className="text-xs text-muted-foreground">{t.body}</p>
        </motion.div>
      </motion.div>
    </motion.li>
  );
}
