import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { X } from "lucide-react";

/** Rasm: lazy, xato bo'lsa chiroyli gradient zaxira */
export function SmartImg({ src, alt = "", className = "", eager = false, style }: { src: string; alt?: string; className?: string; eager?: boolean; style?: React.CSSProperties }) {
  const [bad, setBad] = useState(false);
  useEffect(() => setBad(false), [src]);
  if (!src || bad)
    return (
      <div className={`${className} bg-gradient-to-br from-lapis via-night to-turq/60 pattern-zellige`} style={style} role="img" aria-label={alt} />
    );
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} className={className} style={style} />;
}

export function Reveal({ children, delay = 0, y = 28, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionHead({ kicker, title, sub, light = false, center = false }: { kicker: string; title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <div className={`mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[.28em] ${light ? "text-gold" : "text-clay dark:text-gold"} ${center ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-current" />
        {kicker}
      </div>
      <h2 className={`font-display text-4xl font-semibold leading-[1.05] md:text-5xl ${light ? "text-white" : "text-fg"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-fg/65"}`}>{sub}</p>}
    </Reveal>
  );
}

export function Modal({ open, onClose, children, label = "Close", wide = false, className, style }: { open: boolean; onClose: () => void; children: ReactNode; label?: string; wide?: boolean; className?: string; style?: CSSProperties }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className={`relative w-full ${className ?? (wide ? "max-w-5xl" : "max-w-xl")}`} initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }} style={style as never} onClick={(e) => e.stopPropagation()}>
            <button aria-label={label} onClick={onClose} className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25">
              <X size={20} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Counter({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!m || !inView) return;
    const target = parseInt(m[1], 10);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1200);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  if (!m) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{n}{m[2]}</span>;
}

export function useMediaQuery(q: string, initial = false) {
  const [m, setM] = useState(() => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q).matches : initial));
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}
