"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { HeroParallax } from "@/vendors/aceternity/r/hero-parallax";

const PROPS = { products: [{ title: "Title 1", link: "#item-1", thumbnail: "Design in motion 1" }, { title: "Title 2", link: "#item-2", thumbnail: "Design in motion 2" }, { title: "Title 3", link: "#item-3", thumbnail: "Design in motion 3" }, { title: "Title 4", link: "#item-4", thumbnail: "Design in motion 4" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <HeroParallax {...PROPS} />
    </div>
  );
}
