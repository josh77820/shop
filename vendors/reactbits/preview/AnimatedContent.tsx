"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import AnimatedContent from "@/vendors/reactbits/r/AnimatedContent";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <AnimatedContent >
        <span className="text-2xl font-semibold">Design in motion</span>
      </AnimatedContent>
    </div>
  );
}
