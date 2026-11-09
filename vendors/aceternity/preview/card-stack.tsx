"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { CardStack } from "@/vendors/aceternity/r/card-stack";

const PROPS = { items: [{ id: 1, name: "Name 1", designation: "Design in motion 1", content: <span className="text-2xl font-semibold">Item 1</span> }, { id: 2, name: "Name 2", designation: "Design in motion 2", content: <span className="text-2xl font-semibold">Item 2</span> }, { id: 3, name: "Name 3", designation: "Design in motion 3", content: <span className="text-2xl font-semibold">Item 3</span> }, { id: 4, name: "Name 4", designation: "Design in motion 4", content: <span className="text-2xl font-semibold">Item 4</span> }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <CardStack {...PROPS} />
    </div>
  );
}
