"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { CardStack } from "@/vendors/aceternity/r/card-stack";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <CardStack items={[{ id: 1, name: "Name 1", designation: "Design in motion", content: <span className="text-2xl font-semibold">Design in motion</span> }, { id: 2, name: "Name 2", designation: "Design in motion", content: <span className="text-2xl font-semibold">Design in motion</span> }, { id: 3, name: "Name 3", designation: "Design in motion", content: <span className="text-2xl font-semibold">Design in motion</span> }, { id: 4, name: "Name 4", designation: "Design in motion", content: <span className="text-2xl font-semibold">Design in motion</span> }]} />
    </div>
  );
}
