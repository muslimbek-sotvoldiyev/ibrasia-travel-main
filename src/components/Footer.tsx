import { Link } from "react-router-dom";
import { Compass, Facebook, Instagram, Send } from "lucide-react";
import { useSite } from "@/lib/store";

export default function Footer() {
  const { c, tr, ui } = useSite();
  const s = c.settings;
  return (
    <footer className="bg-[#060f19] pb-24 pt-14 text-white/70 md:pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 text-white"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink"><Compass size={20} /></span><span className="font-display text-xl font-semibold">{s.brand}</span></div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{tr(s.tagline)}</p>
            <p className="mt-4 text-sm font-semibold tracking-wide text-gold">{ui.footer.route}</p>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-white">{ui.footer.links}</h4>
            <ul className="space-y-2 text-sm">
              {([["journeys", ui.nav.journeys], ["uzbekistan", ui.nav.uzbekistan], ["kyrgyzstan", ui.nav.kyrgyzstan], ["gallery", ui.nav.gallery], ["faq", ui.nav.faq]] as const).map(([id, l]) => (
                <li key={id}><Link className="transition hover:text-gold" to={{ pathname: "/", hash: `#${id}` }}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-white">{ui.footer.contact}</h4>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-gold" href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></li>
              {s.email && <li><a className="hover:text-gold" href={`mailto:${s.email}`}>{s.email}</a></li>}
            </ul>
            <div className="mt-4 flex gap-2">
              {[[Instagram, s.instagram], [Facebook, s.facebook], [Send, s.telegram]].map(([I, h], k) => {
                const Ic = I as typeof Send;
                return h ? <a key={k} href={h as string} target="_blank" rel="noreferrer" aria-label="social" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-ink"><Ic size={17} /></a> : null;
              })}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs">
          <span>© {new Date().getFullYear()} {s.brand}. {ui.footer.rights}</span>
          <Link to="/admin" className="opacity-40 transition hover:opacity-100">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
