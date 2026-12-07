import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Plane } from "lucide-react";
import { useSite } from "@/lib/store";
import { SectionHead } from "./ui";

// [lon, lat]
const CITY: Record<string, [number, number]> = {
  Tashkent: [69.24, 41.3], Samarkand: [66.96, 39.65], Bukhara: [64.42, 39.77], Khiva: [60.36, 41.38],
  Bishkek: [74.59, 42.87], "Issyk-Kul": [77.1, 42.45], "Song-Kul": [75.15, 41.8], "Ala-Archa": [74.5, 42.55],
  "Skazka Canyon": [77.0, 42.15], Karakol: [78.39, 42.49], Osh: [72.8, 40.53], Nukus: [59.6, 42.46], Fergana: [71.78, 40.38],
};
const W = 1000, H = 520;
const px = (lon: number) => 130 + ((lon - 59) / (79.5 - 59)) * 800;
const py = (lat: number) => 60 + ((44.2 - lat) / (44.2 - 38.8)) * 400;

export default function RouteMap() {
  const { c, tr, ui } = useSite();
  const [idx, setIdx] = useState(Math.max(0, c.tours.findIndex((t) => t.featured)));
  const tour = c.tours[idx] ?? c.tours[0];
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: false, margin: "-15% 0px" });
  if (!tour) return null;

  const pts = tour.route.filter((r) => CITY[r]).map((r) => ({ name: r, x: px(CITY[r][0]), y: py(CITY[r][1]) }));
  const path = pts.reduce((d, p, k) => {
    if (k === 0) return `M${p.x},${p.y}`;
    const q = pts[k - 1];
    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2 - Math.hypot(p.x - q.x, p.y - q.y) * 0.18;
    return `${d} Q${mx},${my} ${p.x},${p.y}`;
  }, "");
  const first = pts[0];

  return (
    <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
      <div className="pattern-zellige absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead light kicker={ui.routeKicker} title={ui.routeTitle} />
        <div className="mb-6 flex flex-wrap gap-2">
          {c.tours.map((t, k) => (
            <button key={t.id} onClick={() => setIdx(k)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${k === idx ? "bg-gold text-ink" : "bg-white/10 text-white/80 hover:bg-white/20"}`}>{tr(t.title).split(":")[0]} · {t.days} {ui.days}</button>
          ))}
        </div>
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink/60 p-2 shadow-2xl md:p-4">
          <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={ui.routeTitle}>
            <defs>
              <linearGradient id="rg" x1="0" x2="1"><stop offset="0" stopColor="#17b3a8" /><stop offset="1" stopColor="#e0a83c" /></linearGradient>
              <radialGradient id="glow"><stop offset="0" stopColor="#e0a83c" stopOpacity=".55" /><stop offset="1" stopColor="#e0a83c" stopOpacity="0" /></radialGradient>
            </defs>
            {Array.from({ length: 11 }).map((_, k) => <line key={"v" + k} x1={80 + k * 84} y1="20" x2={80 + k * 84} y2={H - 20} stroke="#fff" strokeOpacity=".05" />)}
            {Array.from({ length: 6 }).map((_, k) => <line key={"h" + k} x1="40" y1={50 + k * 84} x2={W - 40} y2={50 + k * 84} stroke="#fff" strokeOpacity=".05" />)}
            <text x={px(64)} y={py(43.2)} fill="#fff" fillOpacity=".09" fontSize="64" fontFamily="Fraunces,serif" fontWeight="700" textAnchor="middle">{ui.map.uz}</text>
            <text x={px(76.3)} y={py(40.6)} fill="#fff" fillOpacity=".09" fontSize="54" fontFamily="Fraunces,serif" fontWeight="700" textAnchor="middle">{ui.map.kg}</text>

            {first && (
              <g>
                <motion.path key={"in" + tour.id} d={`M20,${first.y - 150} Q${first.x * 0.4},${first.y - 220} ${first.x},${first.y}`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="3 8" initial={{ pathLength: 0 } as never} animate={(inView ? { pathLength: 1 } : { pathLength: 0 }) as never} transition={{ duration: 1.6 }} />
                <foreignObject x="10" y={first.y - 205} width="150" height="40"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80"><Plane size={14} className="text-gold" />{ui.map.poland}</div></foreignObject>
              </g>
            )}
            <motion.path key={tour.id} d={path} fill="none" stroke="url(#rg)" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 } as never} animate={(inView ? { pathLength: 1 } : { pathLength: 0 }) as never} transition={{ duration: 2.4, ease: "easeInOut", delay: 0.4 }} />
            {pts.map((p, k) => (
              <motion.g key={tour.id + p.name} initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + (k / pts.length) * 2.2, type: "spring" }} style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
                <circle cx={p.x} cy={p.y} r="26" fill="url(#glow)" />
                <circle cx={p.x} cy={p.y} r="9" fill="#e0a83c" stroke="#0a1624" strokeWidth="3" />
                <text x={p.x} y={p.y - 18} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700" fontFamily="Manrope,sans-serif">{k + 1}</text>
                <text x={p.x} y={p.y + 30} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600" fontFamily="Manrope,sans-serif">{p.name}</text>
              </motion.g>
            ))}
          </svg>
        </div>
        <p className="mt-4 text-sm text-white/50">{ui.route}: {tour.route.join(" → ")}</p>
      </div>
    </section>
  );
}
