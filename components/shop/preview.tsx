"use client";

// 후보 미리보기: 화면에 보일 때만 불러오고, 그려지지 않는 후보는 카드 안에서만 실패를 보인다.
import * as React from "react";
import { previews, broken } from "@/lib/previews.generated";

class Boundary extends React.Component<{ children: React.ReactNode }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) {
    return { err: e.message };
  }
  render() {
    if (this.state.err)
      return (
        <p className="text-center text-xs text-danger">
          여기서는 그려지지 않음 (Provider·데이터 필요 등)
          <br />
          <span className="text-muted-foreground">{this.state.err.slice(0, 120)}</span>
        </p>
      );
    return this.props.children;
  }
}

const cache = new Map<string, React.ComponentType>();
type State = "idle" | "loading" | "none" | "fail" | "broken";

export function Preview({ k }: { k: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [Comp, setComp] = React.useState<React.ComponentType | null>(() => cache.get(k) ?? null);
  const [state, setState] = React.useState<State>(broken.includes(k) ? "broken" : previews[k] ? "idle" : "none");

  React.useEffect(() => {
    if (Comp || !previews[k]) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setState("loading");
        previews[k]()
          .then((m) => {
            const c = (m.default ?? Object.values(m).find((v) => typeof v === "function")) as React.ComponentType | undefined;
            if (!c) return setState("fail");
            cache.set(k, c);
            setComp(() => c);
          })
          .catch(() => setState("fail"));
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [k, Comp]);

  return (
    <div ref={ref} className="flex min-h-44 w-full items-center justify-center overflow-auto p-5">
      {Comp ? (
        <Boundary>
          <div className="flex w-full justify-center motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300">
            <Comp />
          </div>
        </Boundary>
      ) : state === "broken" ? (
        <p className="text-xs text-danger">받은 코드가 지금 버전과 맞지 않음 (코드 보기 가능)</p>
      ) : state === "none" ? (
        <p className="text-xs text-muted-foreground">아직 받지 않은 후보</p>
      ) : state === "fail" ? (
        <p className="text-xs text-danger">불러오지 못함</p>
      ) : (
        <span className="h-4 w-24 animate-pulse rounded bg-muted" />
      )}
    </div>
  );
}

export function CodeView({ k, onClose }: { k: string; onClose: () => void }) {
  const [src, setSrc] = React.useState("불러오는 중…");
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    fetch(`/api/source?key=${encodeURIComponent(k)}`)
      .then((r) => r.text())
      .then(setSrc);
  }, [k]);
  React.useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  const copy = () =>
    navigator.clipboard.writeText(src).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 animate-in fade-in-0 duration-150" onClick={onClose}>
      <div
        role="dialog"
        aria-label={`${k} 코드`}
        className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-xl border bg-card shadow-xl animate-in fade-in-0 zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b px-4 py-2">
          <code className="flex-1 truncate text-sm">{k}</code>
          <button onClick={copy} className="rounded-md border px-2 py-1 text-xs transition-colors hover:bg-accent">
            {copied ? "복사됨" : "복사"}
          </button>
          <button onClick={onClose} className="rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent">
            닫기
          </button>
        </div>
        <pre className="max-h-[75vh] overflow-auto bg-muted/40 p-4 font-mono text-xs leading-5">{src}</pre>
      </div>
    </div>
  );
}
