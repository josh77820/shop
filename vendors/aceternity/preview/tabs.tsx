"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { Tabs } from "@/vendors/aceternity/r/tabs";

const PROPS = { tabs: [{ title: "Title 1", value: "value-1" }, { title: "Title 2", value: "value-2" }, { title: "Title 3", value: "value-3" }, { title: "Title 4", value: "value-4" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Tabs {...PROPS} />
    </div>
  );
}
