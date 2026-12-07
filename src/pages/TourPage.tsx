import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, X as XI, MapPin } from "lucide-react";
import { useSite } from "@/lib/store";
import { Reveal, SmartImg } from "@/components/ui";
import { EnquiryForm } from "@/components/Contact";
import { Lightbox } from "@/components/Gallery";
import NotFound from "./NotFound";

export default function TourPage() {
  const { id } = useParams();
  const { c, tr, ui, ready } = useSite();
  const [lb, setLb] = useState<number | null>(null);
  const t = c.tours.find((x) => x.id === id);
  if (!t) return ready ? <NotFound /> : <div className="min-h-screen" />;
  const T = ui.tour;
  const facts: [string, string][] = [
    [T.duration, `${t.days} ${ui.days}`], [T.countries, t.countries.join(" · ")], [T.group, t.groupSize], [T.level, tr(t.level)], [T.dates, tr(t.dates)],
  ].filter(([, v]) => v) as [string, string][];
  const imgs = [t.image, ...t.gallery.filter((g) => g !== t.image)];

  return (
    <>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-white">
        <SmartImg src={t.image} alt={tr(t.title)} eager className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 md:px-8">
          <Link to={{ pathname: "/", hash: "#journeys" }} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-gold"><ArrowLeft size={16} />{T.back}</Link>
          <div className="text-xs font-bold uppercase tracking-[.25em] text-gold">{tr(t.tagline)}</div>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-[1.05] md:text-6xl">{tr(t.title)}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{tr(t.summary)}</p>
          <div className="mt-6 flex flex-wrap gap-2">{t.route.map((r, k) => <span key={r} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur"><MapPin size={12} className="text-gold" />{k + 1}. {r}</span>)}</div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-16">
          <Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-fg/10 sm:grid-cols-3">
              {facts.map(([k, v]) => <div key={k} className="bg-surface p-5"><div className="text-[11px] font-bold uppercase tracking-[.2em] text-fg/45">{k}</div><div className="mt-1 font-display text-lg font-semibold">{v}</div></div>)}
              <div className="bg-surface p-5"><div className="text-[11px] font-bold uppercase tracking-[.2em] text-fg/45">{ui.from}</div><div className="mt-1 font-display text-lg font-semibold">{t.price ? `${c.settings.currency}${t.price}` : ui.onRequest}</div></div>
            </div>
          </Reveal>

          {t.highlights.length > 0 && (
            <Reveal>
              <h2 className="font-display text-3xl font-semibold">{T.highlights}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.highlights.map((h, k) => <li key={k} className="flex gap-3 rounded-2xl bg-gold/15 p-4 font-medium"><Check className="mt-0.5 shrink-0 text-clay" size={18} />{tr(h)}</li>)}
              </ul>
            </Reveal>
          )}

          {t.itinerary.length > 0 && (
            <div>
              <h2 className="font-display text-3xl font-semibold">{T.itinerary}</h2>
              <p className="mt-2 text-sm text-fg/55">{T.draft}</p>
              <ol className="relative mt-8 space-y-6 border-l-2 border-dashed border-fg/20 pl-8">
                {t.itinerary.map((d, k) => (
                  <Reveal key={k}>
                    <li className="relative">
                      <span className="absolute -left-[3.05rem] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-chip font-display text-sm font-semibold text-gold ring-4 ring-page">{k + 1}</span>
                      <div className="rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-fg/5">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[.2em] text-clay">{ui.day} {k + 1}{d.place && <span className="rounded-full bg-fg/5 px-2 py-0.5 text-fg/60">{d.place}</span>}</div>
                        <h3 className="mt-1 font-display text-xl font-semibold">{tr(d.title)}</h3>
                        <p className="mt-1.5 text-fg/70">{tr(d.text)}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal><div className="h-full rounded-3xl bg-surface p-6 ring-1 ring-fg/5"><h3 className="font-display text-2xl font-semibold">{T.included}</h3><ul className="mt-4 space-y-2.5">{t.included.map((x, k) => <li key={k} className="flex gap-2.5 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-turq" />{tr(x)}</li>)}</ul></div></Reveal>
            <Reveal delay={0.1}><div className="h-full rounded-3xl bg-surface p-6 ring-1 ring-fg/5"><h3 className="font-display text-2xl font-semibold">{T.excluded}</h3><ul className="mt-4 space-y-2.5">{t.excluded.map((x, k) => <li key={k} className="flex gap-2.5 text-sm text-fg/70"><XI size={17} className="mt-0.5 shrink-0 text-clay" />{tr(x)}</li>)}</ul></div></Reveal>
          </div>

          {imgs.length > 1 && (
            <div>
              <h2 className="font-display text-3xl font-semibold">{T.gallery}</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                {imgs.map((g, k) => (
                  <button key={k} onClick={() => setLb(k)} className={`group overflow-hidden rounded-2xl ${k === 0 ? "col-span-2 row-span-2" : ""}`}>
                    <SmartImg src={g} className="h-full min-h-40 w-full object-cover transition duration-700 group-hover:scale-105" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[2rem] bg-ink p-5 pt-6 shadow-2xl">
            <h3 className="mb-4 px-2 font-display text-2xl font-semibold text-white">{T.ask}</h3>
            <EnquiryForm tourId={t.id} key={t.id} />
          </div>
        </aside>
      </div>
      <Lightbox items={imgs.map((s) => ({ src: s, caption: tr(t.title) }))} index={lb} setIndex={setLb} onClose={() => setLb(null)} />
    </>
  );
}
