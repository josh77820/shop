// 테마 프리셋 목록. 색 값은 app/themes.css, 첫 그림 전 적용은 app/layout.tsx.
export type Mode = "light" | "dark" | "system";
export const THEME_KEY = "shop.theme";
export const MODE_KEY = "shop.mode";
export const DEFAULT_THEME = "graphite";

export const THEMES = [
  { id: "graphite", name: "Graphite", desc: "무채색 기본. 정보 밀도 높은 도구·관리 화면.", swatch: ["oklch(0.210 0.006 264)", "oklch(0.920 0.004 264)", "oklch(1 0 0)"] },
  { id: "indigo", name: "Indigo", desc: "차분한 남보라. 일반 SaaS·대시보드.", swatch: ["oklch(0.500 0.210 277)", "oklch(0.700 0.150 277)", "oklch(0.990 0.004 275)"] },
  { id: "blue", name: "Clear Blue", desc: "선명한 파랑. 금융·결제처럼 신뢰가 우선인 화면.", swatch: ["oklch(0.540 0.190 258)", "oklch(0.700 0.150 255)", "oklch(1 0 0)"] },
  { id: "forest", name: "Forest", desc: "깊은 초록. 건강·환경·성장 지표.", swatch: ["oklch(0.480 0.110 155)", "oklch(0.760 0.140 155)", "oklch(1 0 0)"] },
  { id: "terracotta", name: "Terracotta", desc: "따뜻한 적갈색과 미색 배경. 글 중심·커머스.", swatch: ["oklch(0.530 0.140 38)", "oklch(0.720 0.130 40)", "oklch(0.990 0.005 70)"] },
  { id: "plum", name: "Plum", desc: "자주색. 크리에이티브·커뮤니티.", swatch: ["oklch(0.500 0.170 322)", "oklch(0.740 0.140 322)", "oklch(0.990 0.004 320)"] },
  { id: "amber", name: "Amber", desc: "노란 주색에 어두운 글자. 경고·주목을 주색으로 쓰는 브랜드.", swatch: ["oklch(0.820 0.160 80)", "oklch(0.820 0.150 80)", "oklch(0.990 0.004 80)"] },
  { id: "teal", name: "Teal", desc: "청록. 의료·생산성처럼 차분하고 산뜻한 화면.", swatch: ["oklch(0.500 0.085 200)", "oklch(0.770 0.120 195)", "oklch(0.990 0.004 200)"] },
] as const;
