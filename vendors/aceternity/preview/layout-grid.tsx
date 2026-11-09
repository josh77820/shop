"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { LayoutGrid } from "@/vendors/aceternity/r/layout-grid";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <LayoutGrid cards={[{ id: 1, content: <span className="text-2xl font-semibold">Design in motion</span>, className: "Design in motion", thumbnail: "Design in motion" }, { id: 2, content: <span className="text-2xl font-semibold">Design in motion</span>, className: "Design in motion", thumbnail: "Design in motion" }, { id: 3, content: <span className="text-2xl font-semibold">Design in motion</span>, className: "Design in motion", thumbnail: "Design in motion" }, { id: 4, content: <span className="text-2xl font-semibold">Design in motion</span>, className: "Design in motion", thumbnail: "Design in motion" }]} />
    </div>
  );
}
