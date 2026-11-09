"use client";

// 후보 하나만 크게 보기: /preview?key=reui/c-button-1
import * as React from "react";
import { Preview } from "@/components/shop/preview";
import { ThemePicker } from "@/components/shop/theme-picker";

export default function One() {
  const [k, setK] = React.useState<string | null>(null);
  React.useEffect(() => setK(new URLSearchParams(location.search).get("key")), []);
  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center gap-3 border-b px-4">
        <a href="/" className="text-sm text-muted-foreground hover:text-foreground">
          ← shop
        </a>
        <code className="flex-1 truncate text-sm">{k}</code>
        <ThemePicker />
      </header>
      <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center p-6">{k && <Preview k={k} />}</main>
    </div>
  );
}
