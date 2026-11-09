"use client";
// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.
import { AnimatedTestimonials } from "@/vendors/aceternity/r/animated-testimonials";

const PROPS = { testimonials: [{ quote: "Small details make the product feel calm and quick. 1", name: "Name 1", designation: "Design in motion 1", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { quote: "Small details make the product feel calm and quick. 2", name: "Name 2", designation: "Design in motion 2", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { quote: "Small details make the product feel calm and quick. 3", name: "Name 3", designation: "Design in motion 3", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }, { quote: "Small details make the product feel calm and quick. 4", name: "Name 4", designation: "Design in motion 4", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70" }] };

export default function Preview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden">
      <AnimatedTestimonials {...PROPS} />
    </div>
  );
}
