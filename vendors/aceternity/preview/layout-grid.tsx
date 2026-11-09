"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { LayoutGrid } from "@/vendors/aceternity/r/layout-grid";

const PROPS = { cards: [{ id: 1, content: <span className="text-2xl font-semibold">Item 1</span>, className: "Design in motion 1", thumbnail: "Design in motion 1" }, { id: 2, content: <span className="text-2xl font-semibold">Item 2</span>, className: "Design in motion 2", thumbnail: "Design in motion 2" }, { id: 3, content: <span className="text-2xl font-semibold">Item 3</span>, className: "Design in motion 3", thumbnail: "Design in motion 3" }, { id: 4, content: <span className="text-2xl font-semibold">Item 4</span>, className: "Design in motion 4", thumbnail: "Design in motion 4" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <LayoutGrid {...PROPS} />
    </div>
  );
}
