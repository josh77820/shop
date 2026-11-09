"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { Globe } from "@/vendors/aceternity/r/globe";

const PROPS = { globeConfig: {  }, data: [{ order: 100, startLat: 100, startLng: 100, endLat: 100, endLng: 100, arcAlt: 100, color: "#7c5cff" }, { order: 100, startLat: 100, startLng: 100, endLat: 100, endLng: 100, arcAlt: 100, color: "#7c5cff" }, { order: 100, startLat: 100, startLng: 100, endLat: 100, endLng: 100, arcAlt: 100, color: "#7c5cff" }, { order: 100, startLat: 100, startLng: 100, endLat: 100, endLng: 100, arcAlt: 100, color: "#7c5cff" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <Globe {...PROPS} />
    </div>
  );
}
