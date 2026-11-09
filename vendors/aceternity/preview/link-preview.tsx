"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { LinkPreview } from "@/vendors/aceternity/r/link-preview";

const PROPS = { url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <LinkPreview {...PROPS}>
        <span className="text-2xl font-semibold">Design in motion</span>
      </LinkPreview>
    </div>
  );
}
