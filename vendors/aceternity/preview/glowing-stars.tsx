"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { GlowingStarsBackgroundCard } from "@/vendors/aceternity/r/glowing-stars";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <GlowingStarsBackgroundCard >
        <span className="text-2xl font-semibold">Design in motion</span>
      </GlowingStarsBackgroundCard>
    </div>
  );
}
