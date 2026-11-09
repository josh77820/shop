"use client";

// 화면 색 고르기: 프리셋(data-theme) + 밝기(라이트·다크·시스템). 고른 값은 이 브라우저에만 저장한다.
// 첫 그림 전에 같은 값을 넣는 일은 app/layout.tsx 의 THEME_BOOT 가 한다.
import * as React from "react";
import { THEMES, THEME_KEY, MODE_KEY, DEFAULT_THEME, type Mode } from "@/lib/themes";

function read(key: string, fallback: string) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function applyTheme(theme: string, mode: Mode) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const dark = mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

export function ThemePicker() {
  const [theme, setTheme] = React.useState<string>(DEFAULT_THEME);
  const [mode, setMode] = React.useState<Mode>("system");
  const [open, setOpen] = React.useState(false);
  const box = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setTheme(read(THEME_KEY, DEFAULT_THEME));
    setMode(read(MODE_KEY, "system") as Mode);
  }, []);

  // 시스템 밝기를 따를 때는 OS 설정이 바뀌면 바로 따라간다
  React.useEffect(() => {
    if (mode !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => applyTheme(theme, mode);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [theme, mode]);

  React.useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const pickTheme = (id: string) => {
    setTheme(id);
    write(THEME_KEY, id);
    applyTheme(id, mode);
  };
  const pickMode = (m: Mode) => {
    setMode(m);
    write(MODE_KEY, m);
    applyTheme(theme, m);
  };
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="flex h-9 items-center gap-2 rounded-md border bg-card px-2.5 text-sm transition-colors hover:bg-accent"
      >
        <Swatch colors={current.swatch} />
        <span className="hidden sm:inline">{current.name}</span>
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="테마"
          className="absolute right-0 top-11 z-50 w-72 origin-top-right animate-in fade-in-0 zoom-in-95 rounded-lg border bg-popover p-2 text-popover-foreground shadow-lg duration-150"
        >
          <div className="mb-2 grid grid-cols-3 gap-1 rounded-md bg-muted p-1 text-xs">
            {(["light", "dark", "system"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => pickMode(m)}
                className={`rounded px-2 py-1.5 transition-colors ${mode === m ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                {m === "light" ? "라이트" : m === "dark" ? "다크" : "시스템"}
              </button>
            ))}
          </div>
          <ul className="max-h-[60vh] space-y-0.5 overflow-auto">
            {THEMES.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => pickTheme(t.id)}
                  className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors ${t.id === theme ? "bg-accent text-accent-foreground" : "hover:bg-accent/60"}`}
                >
                  <Swatch colors={t.swatch} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{t.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{t.desc}</span>
                  </span>
                  {t.id === theme && <span aria-hidden className="text-xs">✓</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Swatch({ colors }: { colors: readonly string[] }) {
  return (
    <span className="flex -space-x-1.5" aria-hidden>
      {colors.map((c, i) => (
        <span key={i} className="size-4 rounded-full border border-black/10" style={{ background: c }} />
      ))}
    </span>
  );
}
