"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { MenuItem } from "@/vendors/aceternity/r/navbar-menu";

const PROPS = { setActive: () => {}, active: "Design in motion", item: "Design in motion" };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <MenuItem {...PROPS}>
        <span className="text-2xl font-semibold">Design in motion</span>
      </MenuItem>
    </div>
  );
}
