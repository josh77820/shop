"use client";

// 모아 둔 후보: /api/cart → cart.json 에 저장한다(로컬 개발 서버 전용).
import * as React from "react";

export type Pick = { key: string; best?: boolean; note?: string };
export type Cart = { picks: Record<string, Pick[]>; partNotes: Record<string, string>; updatedAt: string | null };
export type SaveState = "" | "saving" | "saved" | "error";

export function useCart() {
  const [cart, setCart] = React.useState<Cart>({ picks: {}, partNotes: {}, updatedAt: null });
  const [saved, setSaved] = React.useState<SaveState>("");
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    fetch("/api/cart")
      .then((r) => r.json())
      .then(setCart)
      .catch(() => {});
  }, []);

  const update = React.useCallback((fn: (c: Cart) => Cart) => {
    setCart((c) => {
      const n = fn(c);
      setSaved("saving");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        fetch("/api/cart", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(n) })
          .then((r) => r.json())
          .then((d) => {
            setSaved("saved");
            setCart((cur) => ({ ...cur, updatedAt: d.updatedAt }));
          })
          .catch(() => setSaved("error"));
      }, 400);
      return n;
    });
  }, []);

  const toggle = (part: string, k: string) =>
    update((c) => {
      const cur = c.picks[part] ?? [];
      const next = cur.some((p) => p.key === k) ? cur.filter((p) => p.key !== k) : [...cur, { key: k, best: cur.length === 0 }];
      return { ...c, picks: { ...c.picks, [part]: next } };
    });
  const setBest = (part: string, k: string) =>
    update((c) => ({ ...c, picks: { ...c.picks, [part]: (c.picks[part] ?? []).map((p) => ({ ...p, best: p.key === k })) } }));
  const setNote = (part: string, k: string, note: string) =>
    update((c) => ({ ...c, picks: { ...c.picks, [part]: (c.picks[part] ?? []).map((p) => (p.key === k ? { ...p, note } : p)) } }));
  const remove = (part: string, k: string) =>
    update((c) => ({ ...c, picks: { ...c.picks, [part]: (c.picks[part] ?? []).filter((p) => p.key !== k) } }));
  const setPartNote = (part: string, note: string) => update((c) => ({ ...c, partNotes: { ...c.partNotes, [part]: note } }));

  return { cart, saved, toggle, setBest, setNote, remove, setPartNote };
}
