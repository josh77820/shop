"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { HoverEffect } from "@/vendors/aceternity/r/card-hover-effect";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <HoverEffect items={[{ title: "Title 1", description: "Short description 1", link: "#" }, { title: "Title 2", description: "Short description 2", link: "#" }, { title: "Title 3", description: "Short description 3", link: "#" }, { title: "Title 4", description: "Short description 4", link: "#" }]} />
    </div>
  );
}
