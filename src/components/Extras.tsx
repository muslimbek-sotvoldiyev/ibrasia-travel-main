import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Heart, Map, Plus, Shield, Sparkles, Star, Users } from "lucide-react";
import { useSite } from "@/lib/store";
import { Reveal, SectionHead } from "./ui";

const ICONS = { shield: Shield, map: Map, users: Users, heart: Heart, sparkles: Sparkles, clock: Clock };

export function Why() {
  const { c, tr, ui } = useSite();
  if (!c.why.length) return null;
  return (
    <section className="bg-page py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead kicker={ui.whyKicker} title={ui.whyTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.why.map((w, i) => {
            const I = ICONS[w.icon] || Sparkles;
            return (
              <Reveal key={w.id} delay={i * 0.08}>
                <div className="group h-full rounded-3xl bg-surface p-7 shadow-sm ring-1 ring-fg/5 transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chip text-gold transition group-hover:rotate-6 group-hover:bg-gold group-hover:text-ink"><I size={26} /></span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{tr(w.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/65">{tr(w.text)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const { c, tr, ui } = useSite();
  if (!c.reviews.length) return null;
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead kicker={ui.reviewsKicker} title={ui.reviewsTitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {c.reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08}>
              <figure className="h-full rounded-3xl bg-page p-7">
                <div className="flex gap-0.5 text-gold">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-4 font-display text-lg leading-snug">“{tr(r.text)}”</blockquote>
                <figcaption className="mt-5 text-sm"><b>{r.name}</b> <span className="text-fg/50">· {r.from}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { c, tr, ui } = useSite();
  const [open, setOpen] = useState<string | null>(c.faq[0]?.id ?? null);
  if (!c.faq.length) return null;
  return (
    <section id="faq" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead kicker={ui.faqKicker} title={ui.faqTitle} />
        <div className="space-y-3">
          {c.faq.map((f) => {
            const o = open === f.id;
            return (
              <div key={f.id} className="overflow-hidden rounded-2xl bg-surface ring-1 ring-fg/5">
                <button onClick={() => setOpen(o ? null : f.id)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold md:text-lg" aria-expanded={o}>
                  {tr(f.q)}
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${o ? "rotate-45 bg-gold" : "bg-fg/5"}`}><Plus size={18} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {o && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-5 pb-5 leading-relaxed text-fg/70">{tr(f.a)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
