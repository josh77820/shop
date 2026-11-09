"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import Carousel from "@/vendors/aceternity/r/carousel";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Carousel slides={[{ title: "Title 1", button: "Design in motion", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 2", button: "Design in motion", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 3", button: "Design in motion", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 4", button: "Design in motion", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }]} />
    </div>
  );
}
