"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import ScrollReveal from "@/vendors/reactbits/r/ScrollReveal";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <ScrollReveal >
        <span className="text-2xl font-semibold">Design in motion</span>
      </ScrollReveal>
    </div>
  );
}
