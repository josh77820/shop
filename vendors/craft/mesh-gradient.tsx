"use client";
// 히어로 메시 그라데이션 — 흐린 색 원 4개가 서로 다른 주기(20~30초)로 천천히 떠다닌다.
// 화면 밖이면 멈추고, 줄인 움직임에서는 한 장면에 멈춘다. 색은 지금 테마의 primary·chart 색.
import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const BLOBS = [
  { color: "var(--primary)", size: "60%", x: [0, 60, -30, 0], y: [0, -40, 30, 0], d: 24, at: "10% 10%" },
  { color: "var(--chart-2)", size: "55%", x: [0, -50, 40, 0], y: [0, 30, -20, 0], d: 28, at: "50% 0%" },
  { color: "var(--chart-5)", size: "50%", x: [0, 40, -60, 0], y: [0, 50, 10, 0], d: 21, at: "0% 50%" },
  { color: "var(--chart-4)", size: "45%", x: [0, -30, 30, 0], y: [0, -30, 40, 0], d: 30, at: "55% 45%" },
];

export default function MeshGradient() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const play = inView && !reduce;
  return (
    <section ref={ref} className="relative isolate flex h-64 w-full items-center overflow-hidden rounded-lg bg-background px-8">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-70">
        {BLOBS.map((b, i) => {
          const [left, top] = b.at.split(" ");
          return (
            <motion.div
              key={i}
              className="absolute aspect-square rounded-full"
              style={{ width: b.size, left, top, background: b.color, filter: "blur(70px)" }}
              animate={play ? { x: b.x, y: b.y } : undefined}
              transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </div>
      <div className="max-w-sm">
        <p className="text-xs font-medium text-muted-foreground">새 기능</p>
        <h3 className="mt-1 text-3xl font-semibold tracking-tight">조용히 흐르는 배경</h3>
        <p className="mt-2 text-sm text-muted-foreground">글자를 가리지 않을 만큼 느리고 흐리게.</p>
      </div>
    </section>
  );
}
