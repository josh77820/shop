"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { ImagesSlider } from "@/vendors/aceternity/r/images-slider";

const PROPS = { images: ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70", "https://images.unsplash.com/photo-1736606355698-5efdb410fe93?w=800&q=70", "https://images.unsplash.com/photo-1720048171230-c60d162f93a0?w=800&q=70", "https://images.unsplash.com/photo-1719937050517-68d4e2a1702e?w=800&q=70", "https://images.unsplash.com/photo-1749738456487-2af715ab65ea?w=800&q=70", "https://images.unsplash.com/photo-1730326405863-c6fa7e499a6e?w=800&q=70", "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&q=70", "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=70"] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <ImagesSlider {...PROPS}>
        <span className="text-2xl font-semibold">Design in motion</span>
      </ImagesSlider>
    </div>
  );
}
