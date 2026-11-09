"use client";
// 바텀시트 끌기 — 손을 따라오고, 빠르게 던지거나 25% 넘게 내리면 닫힌다. 뒤 화면은 살짝 작아져 깊이가 생긴다.
// 수치는 Vaul(MIT) 공개 소스에서 확인한 값: 500ms cubic-bezier(0.32,0.72,0,1), 닫힘 25%, 속도 0.4px/ms(=400px/s).
// 줄인 움직임에서는 열고 닫을 때 미끄러짐 대신 페이드. 끌기는 사용자 입력이라 그대로 둔다.
import * as React from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useReducedMotion, animate } from "motion/react";

const EASE = [0.32, 0.72, 0, 1] as const;

export default function BottomSheet() {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  const y = useMotionValue(0);
  const sheet = React.useRef<HTMLDivElement>(null);
  const h = () => sheet.current?.offsetHeight ?? 300;
  // 끈 비율(0~1) → 뒤 화면 크기·모서리
  const progress = useTransform(y, (v) => 1 - Math.min(Math.max(v / h(), 0), 1));
  const bgScale = useTransform(progress, [0, 1], [1, 0.94]);
  const bgRadius = useTransform(progress, [0, 1], [0, 12]);
  const bgY = useTransform(progress, [0, 1], [0, 10]);

  // 첫 그림 전에 시트를 아래로 내려 둬야 한 번 번쩍이지 않는다
  React.useLayoutEffect(() => {
    if (!open) return;
    y.set(reduce ? 0 : h());
    if (!reduce) animate(y, 0, { duration: 0.5, ease: EASE });
  }, [open, reduce, y]);

  const close = () => {
    if (reduce) return setOpen(false);
    animate(y, h(), { duration: 0.5, ease: EASE }).then(() => setOpen(false));
  };

  return (
    <div className="relative h-80 w-full overflow-hidden rounded-lg bg-black/80">
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background"
        style={open ? { scale: bgScale, borderRadius: bgRadius, y: bgY } : undefined}
      >
        <p className="text-sm text-muted-foreground">뒤 화면</p>
        <button onClick={() => setOpen(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground active:scale-[0.97]">
          시트 열기
        </button>
      </motion.div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={close}
            />
            <motion.div
              ref={sheet}
              role="dialog"
              aria-label="옵션"
              className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t bg-card px-5 pb-6 pt-3 shadow-2xl"
              style={{ y }}
              initial={reduce ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={reduce ? { opacity: 0, transition: { duration: 0.2 } } : undefined}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.08, bottom: 1 }}
              dragMomentum={false}
              onDragEnd={(_, info) => (info.velocity.y > 400 || info.offset.y > h() * 0.25 ? close() : animate(y, 0, { duration: 0.5, ease: EASE }))}
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-muted-foreground/30" />
              <p className="font-medium">공유</p>
              <p className="mt-1 text-sm text-muted-foreground">아래로 끌거나 바깥을 눌러 닫기</p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {["링크", "메일", "메시지", "더보기"].map((t) => (
                  <button key={t} className="rounded-lg bg-muted py-3 text-xs active:scale-[0.97]">
                    {t}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
