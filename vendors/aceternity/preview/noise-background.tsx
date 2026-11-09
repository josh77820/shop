"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { NoiseBackground } from "@/vendors/aceternity/r/noise-background";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <NoiseBackground >
        <span className="text-2xl font-semibold">Design in motion</span>
      </NoiseBackground>
    </div>
  );
}
