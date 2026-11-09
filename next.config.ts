import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 받아 온 예시들이 여러 외부 이미지 주소를 next/image 로 쓴다(개인 로컬 갤러리라 모두 허용)
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
