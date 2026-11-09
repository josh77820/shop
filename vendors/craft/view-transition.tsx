"use client";
// 화면 전환(View Transitions API) — 목록 ↔ 상세를 바꿀 때 같은 이름(view-transition-name)을 가진 썸네일이 이어서 커진다.
// 나머지는 기본 교차 페이드. 지원 안 하는 브라우저는 그냥 바로 바뀐다. 줄인 움직임에서는 짧은 페이드만.
import * as React from "react";
import { flushSync } from "react-dom";

const ITEMS = [
  { id: "x1", name: "새벽", hue: "var(--primary)" },
  { id: "x2", name: "정오", hue: "var(--chart-4)" },
  { id: "x3", name: "노을", hue: "var(--chart-3)" },
];

export default function ViewTransitionDemo() {
  const [open, setOpen] = React.useState<string | null>(null);
  const uid = React.useId().replace(/:/g, "");
  const go = (id: string | null) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!doc.startViewTransition) return setOpen(id);
    doc.startViewTransition(() => flushSync(() => setOpen(id)));
  };
  const item = ITEMS.find((i) => i.id === open);
  return (
    <div className="w-full max-w-sm">
      <style>{`
        ::view-transition-group(*) { animation-duration: 250ms; animation-timing-function: cubic-bezier(0.2, 0, 0, 1); }
        @media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation-duration: 0s; } ::view-transition-old(*), ::view-transition-new(*) { animation-duration: 120ms; } }
      `}</style>
      {item ? (
        <div className="rounded-xl border bg-card p-4">
          <div className="aspect-video w-full rounded-lg" style={{ background: item.hue, viewTransitionName: `${uid}-${item.id}` }} />
          <p className="mt-3 text-lg font-semibold">{item.name}</p>
          <p className="text-sm text-muted-foreground">썸네일이 그대로 커져 상세가 됨</p>
          <button onClick={() => go(null)} className="mt-3 rounded-md border px-3 py-1.5 text-sm active:scale-[0.97]">
            목록으로
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-3 gap-2">
          {ITEMS.map((i) => (
            <li key={i.id}>
              <button onClick={() => go(i.id)} className="w-full text-left">
                <div className="aspect-square w-full rounded-lg" style={{ background: i.hue, viewTransitionName: `${uid}-${i.id}` }} />
                <p className="mt-1 text-xs">{i.name}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
