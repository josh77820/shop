"use client";
// 스크롤 고정 섹션 — 스크롤이 곧 재생 막대. 오른쪽 그림은 고정된 채 진행률대로 바뀌고, 왼쪽 글은 단계마다 교체된다.
// 사진 프레임 대신 canvas 에 코드로 그린 도형을 쓴다(무게 0). 미리보기 칸 안에서 돌도록 스크롤 컨테이너를 따로 둔다.
// 줄인 움직임: 단계별 정지 장면을 차례로 나열.
import * as React from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from "motion/react";

const STEPS = ["모양을 정하고", "색을 입히고", "빛을 더한다"];
const FRAMES = 120;

function draw(ctx: CanvasRenderingContext2D, f: number, colors: string[]) {
  const { width: w, height: h } = ctx.canvas;
  const p = f / (FRAMES - 1);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(p * Math.PI * 1.5);
  const sides = 3 + Math.round(p * 5);
  const r = Math.min(w, h) * (0.25 + p * 0.1);
  ctx.beginPath();
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = colors[0];
  if (p > 0.33) {
    ctx.fillStyle = colors[1];
    ctx.globalAlpha = Math.min((p - 0.33) * 3, 1);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (p > 0.66) {
    ctx.shadowColor = colors[0];
    ctx.shadowBlur = (p - 0.66) * 120;
  }
  ctx.stroke();
  ctx.restore();
}

export default function ScrollSequence() {
  const box = React.useRef<HTMLDivElement>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ container: box, target: track, offset: ["start start", "end end"] });
  const colors = React.useRef<string[]>(["#888", "#ccc"]);

  React.useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    colors.current = [cs.getPropertyValue("--primary").trim() || "#888", cs.getPropertyValue("--chart-2").trim() || "#ccc"];
    const c = canvas.current?.getContext("2d");
    if (c) draw(c, 0, colors.current);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const c = canvas.current?.getContext("2d");
    if (c) requestAnimationFrame(() => draw(c, Math.min(FRAMES - 1, Math.floor(p * FRAMES)), colors.current));
  });

  // 단계별 글 투명도. 구간 값은 0~1 안에서 커지는 순서여야 한다.
  const o0 = useTransform(scrollYProgress, [0, 0.28, 0.36], [1, 1, 0]);
  const o1 = useTransform(scrollYProgress, [0.3, 0.38, 0.62, 0.7], [0, 1, 1, 0]);
  const o2 = useTransform(scrollYProgress, [0.64, 0.72, 1], [0, 1, 1]);
  const o = [o0, o1, o2];

  if (reduce)
    return (
      <ol className="grid w-full gap-2 sm:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s} className="rounded-lg border bg-card p-4 text-sm">
            {s}
          </li>
        ))}
      </ol>
    );

  return (
    <div ref={box} className="relative h-72 w-full overflow-y-auto rounded-lg border bg-background">
      <div ref={track} className="relative h-[300%]">
        <div className="sticky top-0 grid h-72 grid-cols-2 items-center gap-4 px-6">
          <div className="relative h-16">
            {STEPS.map((s, i) => (
              <motion.p key={s} style={{ opacity: o[i] }} className="absolute inset-0 text-2xl font-semibold tracking-tight">
                {s}
              </motion.p>
            ))}
            <p className="absolute -bottom-8 text-xs text-muted-foreground">이 칸 안에서 스크롤</p>
          </div>
          <canvas ref={canvas} width={320} height={320} className="mx-auto aspect-square w-full max-w-[220px]" />
        </div>
      </div>
    </div>
  );
}
