import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Clock, Users } from "lucide-react";
import { useSite } from "@/lib/store";
import { Reveal, SectionHead, SmartImg } from "./ui";
import type { Tour } from "@/lib/types";

export function TourCard({ t, i = 0 }: { t: Tour; i?: number }) {
  const { c, tr, ui } = useSite();
  return (
    <Reveal delay={i * 0.1}>
      <Link to={`/tour/${t.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-lg ring-1 ring-fg/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          <SmartImg src={t.image} alt={tr(t.title)} className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          {t.badge && <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">{tr(t.badge)}</span>}
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">{t.days} {ui.days}</span>
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
            {t.route.slice(0, 5).map((r) => <span key={r} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{r}</span>)}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="text-xs font-bold uppercase tracking-[.2em] text-clay">{tr(t.tagline)}</div>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{tr(t.title)}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-fg/65">{tr(t.summary)}</p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-fg/60">
            <span className="inline-flex items-center gap-1.5"><Clock size={14} />{t.days} {ui.days}</span>
            <span className="inline-flex items-center gap-1.5"><Users size={14} />{t.groupSize}</span>
            {tr(t.dates) && <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} />{tr(t.dates)}</span>}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-fg/10 pt-4">
            <div className="font-display text-lg font-semibold">{t.price ? <><span className="text-xs font-sans font-medium text-fg/50">{ui.from} </span>{c.settings.currency}{t.price}</> : <span className="text-sm font-sans text-fg/60">{ui.onRequest}</span>}</div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chip text-white transition group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink"><ArrowUpRight size={18} /></span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Tours() {
  const { c, ui } = useSite();
  return (
    <section id="journeys" className="scroll-mt-16 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead kicker={ui.journeysKicker} title={ui.journeysTitle} sub={ui.journeysSub} />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {c.tours.map((t, i) => <TourCard key={t.id} t={t} i={i} />)}
        </div>
      </div>
    </section>
  );
}
