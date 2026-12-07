import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSite } from "@/lib/store";
import { Reveal, SectionHead, SmartImg } from "./ui";

export function Lightbox({ items, index, onClose, setIndex }: { items: { src: string; caption: string }[]; index: number | null; onClose: () => void; setIndex: (i: number) => void }) {
  const open = index !== null;
  const go = useCallback((d: number) => { if (index !== null) setIndex((index + d + items.length) % items.length); }, [index, items.length, setIndex]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, go, onClose]);
  const cur = index !== null ? items[index] : null;
  return (
    <AnimatePresence>
      {cur && (
        <motion.div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"><X /></button>
          <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"><ChevronLeft /></button>
          <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"><ChevronRight /></button>
          <motion.div key={index} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex max-h-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <SmartImg src={cur.src} alt={cur.caption} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <p className="mt-4 font-display text-lg text-white">{cur.caption} <span className="ml-2 text-sm text-white/40">{(index ?? 0) + 1}/{items.length}</span></p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Gallery() {
  const { c, tr, ui } = useSite();
  const [cat, setCat] = useState<"all" | "uzbekistan" | "kyrgyzstan" | "journey">("all");
  const [idx, setIdx] = useState<number | null>(null);
  const items = c.gallery.filter((g) => cat === "all" || g.category === cat);
  const tabs: ["all" | "uzbekistan" | "kyrgyzstan" | "journey", string][] = [["all", ui.galleryAll], ["uzbekistan", ui.galleryUz], ["kyrgyzstan", ui.galleryKg], ["journey", ui.galleryJ]];
  if (!c.gallery.length) return null;
  return (
    <section id="gallery" className="scroll-mt-16 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={ui.galleryKicker} title={ui.galleryTitle} />
          <div className="mb-12 flex flex-wrap gap-2">
            {tabs.map(([k, label]) => (
              <button key={k} onClick={() => setCat(k)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === k ? "bg-fg text-page" : "bg-fg/5 text-fg/70 hover:bg-fg/10"}`}>{label}</button>
            ))}
          </div>
        </div>
        <motion.div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button key={g.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={() => setIdx(i)} className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-fg/5">
                <SmartImg src={g.src} alt={tr(g.caption)} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">{tr(g.caption)}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Lightbox items={items.map((g) => ({ src: g.src, caption: tr(g.caption) }))} index={idx} setIndex={setIdx} onClose={() => setIdx(null)} />
    </section>
  );
}
