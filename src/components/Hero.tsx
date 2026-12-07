import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle, Plane } from "lucide-react";
import { useSite } from "@/lib/store";
import { SmartImg, Counter, useMediaQuery } from "./ui";
import { waLink } from "@/lib/media";

export default function Hero() {
  const { c, tr, ui } = useSite();
  const { hero, settings, facts } = c;
  const [i, setI] = useState(0);
  const n = hero.slides.length;

  // --- video fon ---
  const landscapeScreen = useMediaQuery("(min-aspect-ratio: 1/1)", true);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const videoSrc = (!landscapeScreen && hero.videoMobile) || hero.video || "";
  const [vFail, setVFail] = useState(false);
  const [vPortrait, setVPortrait] = useState(false);
  const vref = useRef<HTMLVideoElement>(null);
  useEffect(() => { setVFail(false); setVPortrait(false); }, [videoSrc]);
  const hasVideo = !!videoSrc && !vFail && !reduce;
  // vertikal video keng ekranda kesilib ketmasin: telefon ramkasi rejimi
  const frame = hasVideo && vPortrait && landscapeScreen;

  useEffect(() => {
    if (n < 2 || hasVideo) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n, hasVideo]);

  const slide = hero.slides[i % Math.max(n, 1)];
  const words = tr(hero.title).split(" ");

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      {hasVideo && (
        <>
          {/* orqa fon: poster/rasm xiralashtirilgan */}
          <SmartImg src={hero.slides[0]?.image ?? ""} eager className={`absolute inset-0 h-full w-full object-cover ${frame ? "scale-110 blur-2xl opacity-60" : "opacity-0"}`} />
          <motion.video
            ref={vref}
            key={videoSrc}
            src={videoSrc}
            poster={hero.slides[0]?.image}
            autoPlay muted loop playsInline preload="auto"
            onLoadedMetadata={(e) => setVPortrait(e.currentTarget.videoHeight > e.currentTarget.videoWidth)}
            onError={() => setVFail(true)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
            className={frame
              ? "absolute right-[6%] top-24 hidden aspect-[9/16] h-[calc(100svh-21rem)] rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/25 md:block xl:right-[9%]"
              : "absolute inset-0 h-full w-full object-cover"}
          />
        </>
      )}
      <AnimatePresence mode="sync">
        {!hasVideo && slide && (
          <motion.div key={slide.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6 }}>
            <SmartImg src={slide.image} alt={tr(slide.alt)} eager className="h-full w-full animate-kenburns object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-10 pt-32 md:px-8 md:pb-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.22em] backdrop-blur">
          <Plane size={14} className="text-gold" /> {tr(hero.eyebrow)}
        </motion.div>

        <h1 className={`font-display font-semibold leading-[1.02] ${frame ? "max-w-4xl text-[2.6rem] sm:text-6xl md:text-6xl lg:max-w-[56%] lg:text-[4.4rem]" : "max-w-4xl text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.5rem]"}`}>
          {words.map((w, k) => (
            <span key={k} className="mr-[.25em] inline-block overflow-hidden align-bottom">
              <motion.span className={`inline-block ${k >= words.length - 2 ? "italic text-gold" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.35 + k * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className={`mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg ${frame ? "lg:max-w-[46%]" : ""}`}>{tr(hero.subtitle)}</motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-8 flex flex-wrap gap-3">
          <Link to={{ pathname: "/", hash: "#journeys" }} className="btn-gold">{tr(hero.ctaPrimary)} <ArrowRight size={16} /></Link>
          <a href={waLink(settings.whatsapp, "Hello IBRASIA TRAVEL! ")} target="_blank" rel="noreferrer" className="btn-ghost"><MessageCircle size={16} /> {tr(hero.ctaSecondary)}</a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="glass mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 md:grid-cols-4">
          {facts.slice(0, 4).map((f) => (
            <div key={f.id} className="px-5 py-4 md:px-7 md:py-5">
              <div className="whitespace-nowrap font-display text-xl font-semibold text-gold sm:text-2xl md:text-3xl"><Counter value={f.value} /></div>
              <div className="mt-0.5 text-[11px] uppercase tracking-[.18em] text-white/65">{tr(f.label)}</div>
            </div>
          ))}
        </motion.div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.25em] text-white/80">
            <span className="h-px w-10 bg-gold" />
            <AnimatePresence mode="wait">
              <motion.span key={slide?.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{slide && !hasVideo ? tr(slide.kicker) : ""}</motion.span>
            </AnimatePresence>
          </div>
          <div className={`hidden gap-1.5 ${hasVideo ? "" : "md:flex"}`}>
            {hero.slides.map((s, k) => (
              <button key={s.id} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-3 bg-white/40 hover:bg-white/70"}`} />
            ))}
          </div>
        </div>
      </div>
      <ChevronDown className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 animate-floaty text-white/60 md:block" aria-label={ui.scroll} />
    </section>
  );
}
