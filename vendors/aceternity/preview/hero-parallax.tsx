"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { HeroParallax } from "@/vendors/aceternity/r/hero-parallax";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <HeroParallax products={[{ title: "Title 1", link: "#", thumbnail: "Design in motion" }, { title: "Title 2", link: "#", thumbnail: "Design in motion" }, { title: "Title 3", link: "#", thumbnail: "Design in motion" }, { title: "Title 4", link: "#", thumbnail: "Design in motion" }]} />
    </div>
  );
}
