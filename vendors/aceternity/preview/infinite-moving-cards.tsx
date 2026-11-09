"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { InfiniteMovingCards } from "@/vendors/aceternity/r/infinite-moving-cards";

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <InfiniteMovingCards items={[{ quote: "Small details make the product feel calm and quick.", name: "Name 1", title: "Title 1" }, { quote: "Small details make the product feel calm and quick.", name: "Name 2", title: "Title 2" }, { quote: "Small details make the product feel calm and quick.", name: "Name 3", title: "Title 3" }, { quote: "Small details make the product feel calm and quick.", name: "Name 4", title: "Title 4" }]} />
    </div>
  );
}
