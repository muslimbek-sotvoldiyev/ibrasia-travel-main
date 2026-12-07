import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSite } from "@/lib/store";
import { Reveal, SectionHead, SmartImg } from "./ui";

export function Uzbekistan() {
  const { c, tr, ui } = useSite();
  const list = c.places.filter((p) => p.country === "uzbekistan");
  const scroller = useRef<HTMLDivElement>(null);
  const by = (d: number) => scroller.current?.scrollBy({ left: d * 420, behavior: "smooth" });
  if (!list.length) return null;
  return (
    <section id="uzbekistan" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHead kicker={ui.uzKicker} title={ui.uzTitle} />
          <div className="mb-12 hidden gap-2 md:flex">
            <button aria-label={ui.prev} onClick={() => by(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 transition hover:bg-fg hover:text-page"><ChevronLeft /></button>
            <button aria-label={ui.next} onClick={() => by(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 transition hover:bg-fg hover:text-page"><ChevronRight /></button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 px-5 pb-4 sm:gap-5 md:hidden">
        {list.map((p, i) => (
          <article key={p.id} className="group relative h-80 overflow-hidden rounded-2xl bg-ink shadow-xl sm:h-[24rem]">
            <SmartImg src={p.image} alt={tr(p.name)} className="absolute inset-0 h-full w-full object-cover transition duration-[1400ms] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="absolute left-3 top-3 font-display text-3xl font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</div>
            <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
              <div className="text-[9px] font-bold uppercase tracking-wider text-gold sm:text-[10px]">{tr(p.subtitle)}</div>
              <h3 className="mt-1 font-display text-lg font-semibold leading-tight sm:text-2xl">{tr(p.name)}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">{tr(p.text)}</p>
            </div>
          </article>
        ))}
      </div>
      <div ref={scroller} className="no-scrollbar hidden snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:flex md:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className="snap-start">
            <article className="group relative h-[34rem] w-[78vw] max-w-[24rem] shrink-0 overflow-hidden rounded-[2rem] bg-ink shadow-xl">
              <SmartImg src={p.image} alt={tr(p.name)} className="absolute inset-0 h-full w-full object-cover transition duration-[1400ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute left-6 top-6 font-display text-5xl font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <div className="text-xs font-bold uppercase tracking-[.22em] text-gold">{tr(p.subtitle)}</div>
                <h3 className="mt-1 font-display text-3xl font-semibold">{tr(p.name)}</h3>
                <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100 max-md:max-h-40 max-md:opacity-100">{tr(p.text)}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Kyrgyzstan() {
  const { c, tr, ui } = useSite();
  const list = c.places.filter((p) => p.country === "kyrgyzstan");
  if (!list.length) return null;
  const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", ""];
  return (
    <section id="kyrgyzstan" className="scroll-mt-16 relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead light kicker={ui.kgKicker} title={ui.kgTitle} />
        <div className="grid auto-rows-[15rem] grid-flow-dense gap-4 md:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07} className={`${spans[i % spans.length]} h-full`}>
              <article className="group relative h-full overflow-hidden rounded-3xl">
                <SmartImg src={p.image} alt={tr(p.name)} className="absolute inset-0 h-full w-full object-cover transition duration-[1400ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="text-[11px] font-bold uppercase tracking-[.22em] text-turq">{tr(p.subtitle)}</div>
                  <h3 className="font-display text-2xl font-semibold md:text-3xl">{tr(p.name)}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">{tr(p.text)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
