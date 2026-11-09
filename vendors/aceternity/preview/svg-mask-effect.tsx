"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { MaskContainer } from "@/vendors/aceternity/r/svg-mask-effect";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <MaskContainer >
        <span className="text-2xl font-semibold">Design in motion</span>
      </MaskContainer>
    </div>
  );
}
