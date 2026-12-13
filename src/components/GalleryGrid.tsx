"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CATS, LABEL, PHOTOS, type Cat } from "@/lib/gallery";

/* eslint-disable @next/next/no-img-element */
export default function GalleryGrid() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (cat === "all" ? PHOTOS : PHOTOS.filter((p) => p.cat === cat)), [cat]);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const l = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    l?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      l?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, step]);

  const [touchX, setTouchX] = useState<number | null>(null);
  const current = open !== null ? list[open] : null;

  return (
    <>
      <div className="g-filters" role="tablist" aria-label="Filter photos">
        {CATS.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
          >
            {c.label}
            <span className="mono">{c.id === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.cat === c.id).length}</span>
          </button>
        ))}
      </div>

      <div className="g-grid" key={cat}>
        {list.map((p, i) => (
          <button className="g-item" key={p.src} onClick={() => setOpen(i)} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }} aria-label={`Open photo: ${p.alt}`}>
            <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading={i < 6 ? "eager" : "lazy"} />
            <span className="g-cap mono">{LABEL[p.cat]}</span>
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            setTouchX(null);
          }}
        >
          <img src={current.src} alt={current.alt} key={current.src} />
          <div className="lb-bar">
            <span className="mono">{LABEL[current.cat]} · {String((open ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
            <div className="lb-ctrl">
              <button aria-label="Previous photo" onClick={() => step(-1)}>←</button>
              <button aria-label="Next photo" onClick={() => step(1)}>→</button>
              <button aria-label="Close" onClick={() => setOpen(null)}>✕</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
