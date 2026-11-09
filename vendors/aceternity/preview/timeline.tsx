"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { Timeline } from "@/vendors/aceternity/r/timeline";

const PROPS = { data: [{ title: "Title 1", content: <span className="text-2xl font-semibold">Item 1</span> }, { title: "Title 2", content: <span className="text-2xl font-semibold">Item 2</span> }, { title: "Title 3", content: <span className="text-2xl font-semibold">Item 3</span> }, { title: "Title 4", content: <span className="text-2xl font-semibold">Item 4</span> }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Timeline {...PROPS} />
    </div>
  );
}
