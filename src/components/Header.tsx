import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Compass, Moon, Sun } from "lucide-react";
import { LANGS } from "@/lib/types";
import { useSite } from "@/lib/store";

export default function Header() {
  const { c, lang, setLang, ui, theme, toggleTheme } = useSite();
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const home = pathname === "/";

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const links: [string, string][] = [
    ["journeys", ui.nav.journeys], ["uzbekistan", ui.nav.uzbekistan], ["kyrgyzstan", ui.nav.kyrgyzstan],
    ["gallery", ui.nav.gallery], ["videos", ui.nav.videos], ["faq", ui.nav.faq],
  ];
  const dark = solid || !home;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${dark ? "bg-ink/90 py-3 shadow-xl backdrop-blur-xl" : "bg-transparent py-5"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <Link to="/" className="group flex items-center gap-2 text-white sm:gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink transition group-hover:rotate-45"><Compass size={20} /></span>
            <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-wide max-[379px]:hidden sm:text-xl">{c.settings.brand}</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {links.map(([id, label]) => (
              <Link key={id} to={{ pathname: "/", hash: `#${id}` }} className="relative text-sm font-medium text-white/80 transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full">{label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="flex overflow-hidden rounded-full border border-white/25 text-xs font-bold text-white">
              {LANGS.map((l) => (
                <button key={l} onClick={() => setLang(l)} className={`px-2 py-1.5 uppercase transition sm:px-3 ${lang === l ? "bg-white text-ink" : "hover:bg-white/10"}`}>{l}</button>
              ))}
            </div>
            <button onClick={toggleTheme} aria-label={theme === "dark" ? ui.theme.light : ui.theme.dark} title={theme === "dark" ? ui.theme.light : ui.theme.dark} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white/10">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to={{ pathname: "/", hash: "#contact" }} className="btn-gold hidden !py-2.5 sm:inline-flex">{ui.book}</Link>
            <button aria-label="Menu" onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"><Menu size={20} /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col bg-ink pattern-zellige px-7 py-6 text-white" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.3 }}>
            <button aria-label={ui.close} onClick={() => setOpen(false)} className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10"><X size={20} /></button>
            <div className="mt-8 flex flex-1 flex-col justify-center gap-5">
              {[...links, ["contact", ui.nav.contact] as [string, string]].map(([id, label], i) => (
                <motion.div key={id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link to={{ pathname: "/", hash: `#${id}` }} onClick={() => setOpen(false)} className="font-display text-4xl font-semibold hover:text-gold">{label}</Link>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-white/50">{c.settings.phone}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
