"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { FloatingDock } from "@/vendors/aceternity/r/floating-dock";

const PROPS = { items: [{ title: "Title 1", icon: <span className="text-2xl font-semibold">Item 1</span>, href: "#item-1" }, { title: "Title 2", icon: <span className="text-2xl font-semibold">Item 2</span>, href: "#item-2" }, { title: "Title 3", icon: <span className="text-2xl font-semibold">Item 3</span>, href: "#item-3" }, { title: "Title 4", icon: <span className="text-2xl font-semibold">Item 4</span>, href: "#item-4" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <FloatingDock {...PROPS} />
    </div>
  );
}
