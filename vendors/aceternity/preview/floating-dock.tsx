"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { FloatingDock } from "@/vendors/aceternity/r/floating-dock";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <FloatingDock items={[{ title: "Title 1", icon: <span className="text-2xl font-semibold">Design in motion</span>, href: "#" }, { title: "Title 2", icon: <span className="text-2xl font-semibold">Design in motion</span>, href: "#" }, { title: "Title 3", icon: <span className="text-2xl font-semibold">Design in motion</span>, href: "#" }, { title: "Title 4", icon: <span className="text-2xl font-semibold">Design in motion</span>, href: "#" }]} />
    </div>
  );
}
