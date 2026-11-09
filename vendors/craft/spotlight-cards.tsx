"use client";
// 커서 스포트라이트 카드 — 마우스 위치에 원형 빛이 생겨 카드 표면과 테두리가 드러난다.
// 카드마다 자기 기준 좌표(--x, --y)를 받아, 카드 사이를 지나가도 빛이 이어진다.
// 위치는 CSS 변수로만 바꿔 다시 그리지 않는다. 터치 기기(hover 없음)에서는 빛을 끈다.
import * as React from "react";

const ITEMS = [
  { t: "빠른 검색", d: "입력하는 동안 결과가 바로 바뀜" },
  { t: "기록 되돌리기", d: "30일 안의 변경을 되돌림" },
  { t: "팀 공유", d: "링크 하나로 같이 봄" },
];

export default function SpotlightCards() {
  const ref = React.useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    ref.current.querySelectorAll<HTMLElement>("[data-card]").forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", `${e.clientX - r.left}px`);
      c.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
    ref.current.style.setProperty("--o", "1");
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => ref.current?.style.setProperty("--o", "0")}
      className="grid w-full gap-3 sm:grid-cols-3"
      style={{ "--o": 0 } as React.CSSProperties}
    >
      {ITEMS.map((it) => (
        <div key={it.t} data-card className="relative overflow-hidden rounded-xl border bg-card p-4">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-200 [@media(hover:none)]:hidden"
            style={{ opacity: "var(--o)", background: "radial-gradient(220px circle at var(--x) var(--y), color-mix(in oklab, var(--primary) 12%, transparent), transparent 70%)" }}
          />
          {/* 테두리 빛: 1px 안쪽만 남기는 마스크 */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] p-px transition-opacity duration-200 [@media(hover:none)]:hidden"
            style={{
              opacity: "var(--o)",
              background: "radial-gradient(160px circle at var(--x) var(--y), var(--primary), transparent 70%)",
              mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
            }}
          />
          <p className="relative text-sm font-medium">{it.t}</p>
          <p className="relative mt-1 text-xs text-muted-foreground">{it.d}</p>
        </div>
      ))}
    </div>
  );
}
