import type { Metadata } from "next";
import "./globals.css";
import "./themes.css";
import { THEME_KEY, MODE_KEY, DEFAULT_THEME } from "@/lib/themes";

export const metadata: Metadata = {
  title: "shop",
  description: "공개 컴포넌트 레지스트리 후보를 테마별로 그려 보고 모아 두는 UI 참고 갤러리",
};

// 첫 그림 전에 저장된 테마·밝기를 <html> 에 넣어 깜빡임을 막는다(components/shop/theme-picker.tsx 와 같은 규칙)
const THEME_BOOT = `(function(){try{var d=document.documentElement,t=localStorage.getItem(${JSON.stringify(THEME_KEY)})||${JSON.stringify(DEFAULT_THEME)},m=localStorage.getItem(${JSON.stringify(MODE_KEY)})||"system",k=m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);d.dataset.theme=t;d.classList.toggle("dark",k);d.style.colorScheme=k?"dark":"light"}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-theme={DEFAULT_THEME} className="h-full font-sans antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
      </head>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
