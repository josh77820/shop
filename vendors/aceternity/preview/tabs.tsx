"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { Tabs } from "@/vendors/aceternity/r/tabs";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Tabs tabs={[{ title: "Title 1", value: "Design in motion" }, { title: "Title 2", value: "Design in motion" }, { title: "Title 3", value: "Design in motion" }, { title: "Title 4", value: "Design in motion" }]} />
    </div>
  );
}
