"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { Notch } from "@/vendors/aceternity/r/notch";

const PROPS = { items: [{ id: "id-1", label: <span className="text-2xl font-semibold">Item 1</span>, options: [{ id: "id-1", label: <span className="text-2xl font-semibold">Item 1</span> }, { id: "id-2", label: <span className="text-2xl font-semibold">Item 2</span> }, { id: "id-3", label: <span className="text-2xl font-semibold">Item 3</span> }, { id: "id-4", label: <span className="text-2xl font-semibold">Item 4</span> }] }, { id: "id-2", label: <span className="text-2xl font-semibold">Item 2</span>, options: [{ id: "id-1", label: <span className="text-2xl font-semibold">Item 1</span> }, { id: "id-2", label: <span className="text-2xl font-semibold">Item 2</span> }, { id: "id-3", label: <span className="text-2xl font-semibold">Item 3</span> }, { id: "id-4", label: <span className="text-2xl font-semibold">Item 4</span> }] }, { id: "id-3", label: <span className="text-2xl font-semibold">Item 3</span>, options: [{ id: "id-1", label: <span className="text-2xl font-semibold">Item 1</span> }, { id: "id-2", label: <span className="text-2xl font-semibold">Item 2</span> }, { id: "id-3", label: <span className="text-2xl font-semibold">Item 3</span> }, { id: "id-4", label: <span className="text-2xl font-semibold">Item 4</span> }] }, { id: "id-4", label: <span className="text-2xl font-semibold">Item 4</span>, options: [{ id: "id-1", label: <span className="text-2xl font-semibold">Item 1</span> }, { id: "id-2", label: <span className="text-2xl font-semibold">Item 2</span> }, { id: "id-3", label: <span className="text-2xl font-semibold">Item 3</span> }, { id: "id-4", label: <span className="text-2xl font-semibold">Item 4</span> }] }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Notch {...PROPS} />
    </div>
  );
}
