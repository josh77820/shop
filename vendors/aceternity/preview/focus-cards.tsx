"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { FocusCards } from "@/vendors/aceternity/r/focus-cards";

const PROPS = { cards: [{ title: "Title 1", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 2", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 3", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { title: "Title 4", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <FocusCards {...PROPS} />
    </div>
  );
}
