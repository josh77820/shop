"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { HoverEffect } from "@/vendors/aceternity/r/card-hover-effect";

const PROPS = { items: [{ title: "Title 1", description: "Short description 1", link: "#item-1" }, { title: "Title 2", description: "Short description 2", link: "#item-2" }, { title: "Title 3", description: "Short description 3", link: "#item-3" }, { title: "Title 4", description: "Short description 4", link: "#item-4" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <HoverEffect {...PROPS} />
    </div>
  );
}
