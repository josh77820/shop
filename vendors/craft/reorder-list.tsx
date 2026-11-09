"use client";
// 목록 순서 바뀜 — 끌어 놓거나 정렬을 바꾸면 항목이 순간이동하지 않고 새 자리로 미끄러진다(motion Reorder).
// 손잡이로만 끌리고, 키보드는 항목에서 Alt+↑/↓. 바뀐 위치는 aria-live 로 알린다.
import * as React from "react";
import { Reorder, useDragControls, MotionConfig } from "motion/react";

type Item = { id: string; name: string; size: number };
const START: Item[] = [
  { id: "1", name: "기획서.pdf", size: 820 },
  { id: "2", name: "회의록.docx", size: 120 },
  { id: "3", name: "표지.png", size: 2400 },
  { id: "4", name: "예산.xlsx", size: 64 },
];

export default function ReorderList() {
  const [items, setItems] = React.useState(START);
  const [say, setSay] = React.useState("");
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    setItems(n);
    setSay(`${n[j].name}: ${j + 1}번째로 이동`);
  };
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full max-w-sm">
        <div className="mb-2 flex gap-1 text-xs">
          <button onClick={() => setItems([...items].sort((a, b) => a.name.localeCompare(b.name, "ko")))} className="rounded-md border px-2 py-1 hover:bg-accent">
            이름순
          </button>
          <button onClick={() => setItems([...items].sort((a, b) => b.size - a.size))} className="rounded-md border px-2 py-1 hover:bg-accent">
            크기순
          </button>
        </div>
        <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-1.5">
          {items.map((it, i) => (
            <Row key={it.id} item={it} onKey={(d) => move(i, d)} />
          ))}
        </Reorder.Group>
        <p aria-live="polite" className="sr-only">
          {say}
        </p>
      </div>
    </MotionConfig>
  );
}

function Row({ item, onKey }: { item: Item; onKey: (d: number) => void }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.03, boxShadow: "0 8px 24px rgb(0 0 0 / 0.12)", zIndex: 10 }}
      className="relative flex items-center gap-3 rounded-lg border bg-card px-3 py-2 text-sm"
      tabIndex={0}
      onKeyDown={(e) => {
        if (!e.altKey) return;
        if (e.key === "ArrowUp") (e.preventDefault(), onKey(-1));
        if (e.key === "ArrowDown") (e.preventDefault(), onKey(1));
      }}
    >
      <button aria-label="끌어서 순서 바꾸기" onPointerDown={(e) => controls.start(e)} className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing">
        ⋮⋮
      </button>
      <span className="flex-1">{item.name}</span>
      <span className="text-xs tabular-nums text-muted-foreground">{item.size.toLocaleString()} KB</span>
    </Reorder.Item>
  );
}
