"use client";

// shop: 부품마다 공개 레지스트리 후보(coss ui · ReUI 무료 · Dice UI · Magic UI · Cult UI · Eldora UI · Aceternity · React Bits)를 고른 테마로 그려 보고 모아 둔다.
import * as React from "react";
import catalogJson from "@/lib/catalog.json";
import { Preview, CodeView } from "@/components/shop/preview";
import { ThemePicker } from "@/components/shop/theme-picker";
import { useCart } from "@/lib/use-cart";

type Vendor = "craft" | "coss" | "reui" | "dice" | "magicui" | "cult" | "eldora" | "aceternity" | "reactbits";
type Cand = { key: string; vendor: Vendor; name: string; title: string; desc?: string; url?: string };
type Part = { id: string; name: string; group: string; desc: string; refs?: { label: string; url: string }[]; candidates: Cand[] };

const catalog = catalogJson as Part[];
const GROUPS = [...new Set(catalog.map((p) => p.group))];
const TOTAL = new Set(catalog.flatMap((p) => p.candidates.map((c) => c.key))).size; // 여러 부품에 걸린 후보는 한 번만 셈
const PAGE = 24;
const VENDOR: Record<Vendor, { label: string; dot: string; url: (n: string) => string }> = {
  craft: { label: "직접 만듦", dot: "bg-primary", url: () => "#" },
  coss: { label: "coss ui", dot: "bg-chart-1", url: () => "https://coss.com/ui/particles" },
  reui: { label: "ReUI", dot: "bg-chart-2", url: (n) => `https://reui.io/components/${n.replace(/^c-/, "").replace(/-\d+$/, "")}` },
  dice: { label: "Dice UI", dot: "bg-chart-3", url: (n) => `https://diceui.com/docs/components/${n.replace(/-demo$|-[a-z]+-demo$/, "")}` },
  magicui: { label: "Magic UI", dot: "bg-chart-4", url: (n) => `https://magicui.design/docs/components/${base(n)}` },
  cult: { label: "Cult UI", dot: "bg-chart-5", url: (n) => `https://www.cult-ui.com/docs/components/${base(n)}` },
  eldora: { label: "Eldora UI", dot: "bg-muted-foreground", url: (n) => `https://www.eldoraui.site/docs/components/${base(n)}` },
  aceternity: { label: "Aceternity", dot: "bg-foreground", url: (n) => `https://ui.aceternity.com/components/${base(n)}` },
  reactbits: { label: "React Bits", dot: "bg-destructive", url: () => "https://reactbits.dev" },
};
const VENDORS = Object.keys(VENDOR) as Vendor[];
function base(n: string) {
  return n.replace(/-demo(-\d+)?$/, "");
}

export default function Shop() {
  const { cart, saved, toggle, setBest, setNote, remove, setPartNote } = useCart();
  const [partId, setPartId] = React.useState("button");
  const [vend, setVend] = React.useState<"all" | Vendor>("all");
  const [onlyPicked, setOnlyPicked] = React.useState(false);
  const [limit, setLimit] = React.useState(PAGE);
  const [code, setCode] = React.useState<string | null>(null);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [q, setQ] = React.useState("");

  React.useEffect(() => {
    const p = new URLSearchParams(location.search).get("part");
    if (p && catalog.some((x) => x.id === p)) setPartId(p);
  }, []);

  const part = catalog.find((p) => p.id === partId) ?? catalog[0];
  const picks = cart.picks[part.id] ?? [];
  const isPicked = (k: string) => picks.some((p) => p.key === k);
  const totalPicks = Object.values(cart.picks).reduce((a, l) => a + l.length, 0);
  const list = part.candidates.filter((c) => (vend === "all" || c.vendor === vend) && (!onlyPicked || isPicked(c.key)));

  const choose = (id: string) => {
    setPartId(id);
    setLimit(PAGE);
    setOnlyPicked(false);
    setVend("all");
    history.replaceState(null, "", `?part=${id}`);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-md">
        <div className="flex h-14 items-center gap-3 px-4 lg:px-6">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight">shop</span>
            <span className="hidden text-xs text-muted-foreground md:inline">
              부품 {catalog.length} · 후보 {TOTAL}
            </span>
          </div>
          <div className="flex-1" />
          <span aria-live="polite" className="hidden text-xs text-muted-foreground sm:inline">
            {saved === "saving" ? "저장 중…" : saved === "saved" ? "저장됨" : saved === "error" ? "저장 실패" : ""}
          </span>
          <ThemePicker />
          <button
            onClick={() => setCartOpen(true)}
            className="flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-[opacity,transform] hover:opacity-90 active:scale-[0.97]"
          >
            모음
            <span className="rounded-full bg-primary-foreground/20 px-1.5 text-xs tabular-nums">{totalPicks}</span>
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[264px_1fr]">
        {/* 넓은 화면: 왼쪽 부품 목록 */}
        <nav aria-label="부품" className="hidden border-r lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:overflow-auto">
          <div className="sticky top-0 z-10 bg-background p-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="부품 찾기"
              className="h-9 w-full rounded-md border bg-card px-3 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/40"
            />
          </div>
          <div className="px-3 pb-6">
            {GROUPS.map((g) => {
              const ps = catalog.filter((p) => p.group === g && (!q || p.name.includes(q) || p.id.includes(q.toLowerCase())));
              if (!ps.length) return null;
              return (
                <div key={g} className="mb-4">
                  <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{g}</p>
                  {ps.map((p) => {
                    const n = (cart.picks[p.id] ?? []).length;
                    const on = p.id === part.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => choose(p.id)}
                        aria-current={on ? "page" : undefined}
                        className={`relative flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${on ? "bg-accent font-medium text-accent-foreground" : "text-foreground/80 hover:bg-accent/60 hover:text-foreground"}`}
                      >
                        {on && <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-primary" aria-hidden />}
                        <span className="flex-1 truncate">{p.name}</span>
                        {n > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground tabular-nums">{n}</span>}
                        <span className="text-[10px] tabular-nums text-muted-foreground">{p.candidates.length}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </nav>

        <main className="min-w-0 px-4 py-5 lg:px-8 lg:py-7">
          {/* 좁은 화면: 부품 고르기 */}
          <label className="mb-4 block lg:hidden">
            <span className="sr-only">부품</span>
            <select value={part.id} onChange={(e) => choose(e.target.value)} className="h-10 w-full rounded-md border bg-card px-3 text-sm">
              {GROUPS.map((g) => (
                <optgroup key={g} label={g}>
                  {catalog
                    .filter((p) => p.group === g)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.candidates.length})
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>

          <section className="mb-6">
            <p className="text-xs text-muted-foreground">{part.group}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{part.name}</h1>
              {picks.length > 0 && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">모음 {picks.length}</span>}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{part.desc}</p>
            {!!part.refs?.length && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-muted-foreground">레퍼런스</span>
                {part.refs.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="rounded-full border bg-card px-2.5 py-0.5 transition-colors hover:bg-accent">
                    {r.label} ↗
                  </a>
                ))}
              </div>
            )}
            <textarea
              value={cart.partNotes[part.id] ?? ""}
              onChange={(e) => setPartNote(part.id, e.target.value)}
              placeholder="이 부품 메모 (예: 모양은 A, 동작은 B)"
              rows={2}
              className="mt-3 w-full max-w-2xl rounded-md border bg-card px-3 py-2 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/40"
            />
          </section>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <div role="tablist" aria-label="출처" className="flex max-w-full overflow-x-auto rounded-lg bg-muted p-1">
              {(["all", ...VENDORS] as const).map((v) => {
                const n = v === "all" ? part.candidates.length : part.candidates.filter((c) => c.vendor === v).length;
                if (!n) return null;
                const on = vend === v;
                return (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setVend(v);
                      setLimit(PAGE);
                    }}
                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-sm transition-colors ${on ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {v !== "all" && <span className={`size-1.5 rounded-full ${VENDOR[v].dot}`} aria-hidden />}
                    {v === "all" ? "전체" : VENDOR[v].label}
                    <span className="text-xs tabular-nums text-muted-foreground">{n}</span>
                  </button>
                );
              })}
            </div>
            <label className="ml-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <input type="checkbox" checked={onlyPicked} onChange={(e) => setOnlyPicked(e.target.checked)} className="accent-primary" />
              모은 것만
            </label>
          </div>

          {list.length === 0 ? (
            <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
              {part.candidates.length === 0 ? "공개 레지스트리에 후보가 없는 부품. 메모에 참고할 출처(URL)를 적어 두기" : "조건에 맞는 후보 없음"}
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {list.slice(0, limit).map((c) => {
                const picked = isPicked(c.key);
                const pk = picks.find((p) => p.key === c.key);
                return (
                  <article
                    key={c.key}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-card transition-[box-shadow,border-color] duration-200 hover:shadow-md motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 ${picked ? "border-primary ring-1 ring-primary" : "hover:border-foreground/20"}`}
                  >
                    <Preview k={c.key} />
                    <footer className="mt-auto border-t bg-muted/30 px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className={`size-1.5 shrink-0 rounded-full ${VENDOR[c.vendor].dot}`} title={VENDOR[c.vendor].label} />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium" title={c.desc || c.title}>
                          {c.title || c.name}
                        </span>
                      </div>
                      {c.vendor === "craft" && c.desc && <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>}
                      <div className="mt-2 flex items-center gap-1.5">
                        <code className="flex-1 truncate text-[10px] text-muted-foreground">{c.name}</code>
<a href={`/preview?key=${encodeURIComponent(c.key)}`} target="_blank" rel="noreferrer" className="rounded-md border bg-background px-2 py-1 text-xs transition-colors hover:bg-accent">
                          크게
                        </a>
                        <button onClick={() => setCode(c.key)} className="rounded-md border bg-background px-2 py-1 text-xs transition-colors hover:bg-accent">
                          코드
                        </button>
                        <a href={c.url ?? VENDOR[c.vendor].url(c.name)} target="_blank" rel="noreferrer" className="rounded-md border bg-background px-2 py-1 text-xs transition-colors hover:bg-accent">
                          {c.vendor === "craft" ? "참고" : "원본"}
                        </a>
                        <button
                          onClick={() => toggle(part.id, c.key)}
                          aria-pressed={picked}
                          className={`rounded-md px-3 py-1 text-xs font-medium transition-[background-color,transform] active:scale-95 ${picked ? "bg-primary text-primary-foreground" : "border bg-background hover:bg-accent"}`}
                        >
                          {picked ? "모음 ✓" : "모으기"}
                        </button>
                      </div>
                      {picked && (
                        <div className="mt-2 flex items-center gap-2 motion-safe:animate-in motion-safe:fade-in-0">
                          <label className="flex items-center gap-1 text-xs">
                            <input type="radio" checked={!!pk?.best} onChange={() => setBest(part.id, c.key)} className="accent-primary" />
                            1순위
                          </label>
                          <input
                            value={pk?.note ?? ""}
                            onChange={(e) => setNote(part.id, c.key, e.target.value)}
                            placeholder="고칠 점·쓸 곳"
                            className="min-w-0 flex-1 rounded-md border bg-background px-2 py-1 text-xs"
                          />
                        </div>
                      )}
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
          {list.length > limit && (
            <div className="mt-6 text-center">
              <button onClick={() => setLimit((l) => l + PAGE)} className="rounded-md border bg-card px-4 py-2 text-sm transition-colors hover:bg-accent">
                더 보기 ({list.length - limit})
              </button>
            </div>
          )}
        </main>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/30 animate-in fade-in-0 duration-200" onClick={() => setCartOpen(false)}>
          <aside
            aria-label="모음"
            className="flex h-full w-full max-w-md flex-col border-l bg-background shadow-xl animate-in slide-in-from-right duration-300 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center border-b px-4">
              <h2 className="flex-1 font-semibold">모음 {totalPicks}</h2>
              <button onClick={() => setCartOpen(false)} className="rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-accent">
                닫기
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-auto p-4">
              {totalPicks === 0 && <p className="text-sm text-muted-foreground">모은 후보 없음</p>}
              {catalog
                .filter((p) => (cart.picks[p.id] ?? []).length)
                .map((p) => (
                  <div key={p.id} className="overflow-hidden rounded-xl border bg-card">
                    <button
                      onClick={() => {
                        choose(p.id);
                        setCartOpen(false);
                      }}
                      className="w-full border-b px-3 py-2 text-left text-sm font-semibold transition-colors hover:bg-accent"
                    >
                      {p.name}
                    </button>
                    <ul className="divide-y">
                      {(cart.picks[p.id] ?? []).map((pk) => (
                        <li key={pk.key} className="space-y-1.5 px-3 py-2 text-xs">
                          <div className="flex items-center gap-2">
                            <label className="flex items-center gap-1">
                              <input type="radio" checked={!!pk.best} onChange={() => setBest(p.id, pk.key)} className="accent-primary" />
                              1순위
                            </label>
                            <code className="flex-1 truncate">{pk.key}</code>
                            <button onClick={() => remove(p.id, pk.key)} className="text-danger hover:underline">
                              빼기
                            </button>
                          </div>
                          <input
                            value={pk.note ?? ""}
                            onChange={(e) => setNote(p.id, pk.key, e.target.value)}
                            placeholder="고칠 점·쓸 곳"
                            className="w-full rounded-md border bg-background px-2 py-1"
                          />
                        </li>
                      ))}
                    </ul>
                    {cart.partNotes[p.id] && <p className="border-t px-3 py-2 text-xs text-muted-foreground">메모: {cart.partNotes[p.id]}</p>}
                  </div>
                ))}
            </div>
            <p className="border-t px-4 py-3 text-xs text-muted-foreground">
              <code>cart.json</code>에 자동 저장
            </p>
          </aside>
        </div>
      )}
      {code && <CodeView k={code} onClose={() => setCode(null)} />}
    </div>
  );
}
