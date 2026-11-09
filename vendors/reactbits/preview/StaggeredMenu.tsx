"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import StaggeredMenu from "@/vendors/reactbits/r/StaggeredMenu";

const PROPS = { isFixed: true };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <StaggeredMenu {...PROPS} />
    </div>
  );
}
