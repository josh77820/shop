"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { FloatingNav } from "@/vendors/aceternity/r/floating-navbar";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <FloatingNav navItems={[{ name: "Name 1", link: "#" }, { name: "Name 2", link: "#" }, { name: "Name 3", link: "#" }, { name: "Name 4", link: "#" }]} />
    </div>
  );
}
