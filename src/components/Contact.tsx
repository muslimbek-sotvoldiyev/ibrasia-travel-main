import { useState } from "react";
import { Check, Instagram, Facebook, MessageCircle, Phone, Send, Mail } from "lucide-react";
import { useSite } from "@/lib/store";
import { SmartImg, Reveal } from "./ui";
import { waLink } from "@/lib/media";

export function EnquiryForm({ tourId, dark = false }: { tourId?: string; dark?: boolean }) {
  const { c, tr, ui } = useSite();
  const f = ui.form;
  const [st, setSt] = useState<"idle" | "sending" | "sent" | "wa">("idle");
  const [err, setErr] = useState(false);
  const [v, setV] = useState({ name: "", phone: "", email: "", tour: tourId || "", people: "2", date: "", msg: "", consent: false });
  const set = (k: keyof typeof v, val: string | boolean) => setV((p) => ({ ...p, [k]: val }));
  const tourTitle = tr(c.tours.find((t) => t.id === v.tour)?.title) || f.any;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!v.name.trim() || !v.phone.trim() || !v.consent) return setErr(true);
    setErr(false);
    const payload = { ...v, tourTitle, site: location.origin, at: new Date().toISOString() };
    const text = `Hello ${c.settings.brand}!\n${f.name}: ${v.name}\n${f.phone}: ${v.phone}${v.email ? `\n${f.email}: ${v.email}` : ""}\n${f.tour}: ${tourTitle}\n${f.people}: ${v.people}${v.date ? `\n${f.date}: ${v.date}` : ""}${v.msg ? `\n${v.msg}` : ""}`;
    if (c.settings.webhookUrl) {
      setSt("sending");
      try {
        await fetch(c.settings.webhookUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        setSt("sent");
      } catch { window.open(waLink(c.settings.whatsapp, text), "_blank"); setSt("wa"); }
    } else {
      window.open(waLink(c.settings.whatsapp, text), "_blank");
      setSt("wa");
    }
  }

  if (st === "sent" || st === "wa")
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl bg-surface p-8 text-center text-fg">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-turq text-white"><Check size={28} /></span>
        <p className="font-display text-xl">{st === "sent" ? f.sent : f.opening}</p>
      </div>
    );

  const lab = `mb-1.5 block text-xs font-bold uppercase tracking-wider ${dark ? "text-white/70" : "text-fg/60"}`;
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-surface p-6 text-fg shadow-2xl md:p-8 sm:grid-cols-2" noValidate>
      <label className="sm:col-span-1"><span className={lab.replace("text-white/70", "text-fg/60")}>{f.name} *</span><input className="field" value={v.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
      <label><span className={lab.replace("text-white/70", "text-fg/60")}>{f.phone} *</span><input className="field" value={v.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" autoComplete="tel" /></label>
      <label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fg/60">{f.email}</span><input className="field" type="email" value={v.email} onChange={(e) => set("email", e.target.value)} /></label>
      <label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fg/60">{f.tour}</span>
        <select className="field" value={v.tour} onChange={(e) => set("tour", e.target.value)}>
          <option value="">{f.any}</option>
          {c.tours.map((t) => <option key={t.id} value={t.id}>{tr(t.title)}</option>)}
        </select></label>
      <label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fg/60">{f.people}</span><input className="field" type="number" min={1} value={v.people} onChange={(e) => set("people", e.target.value)} /></label>
      <label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fg/60">{f.date}</span><input className="field" value={v.date} onChange={(e) => set("date", e.target.value)} placeholder="2027-06" /></label>
      <label className="sm:col-span-2"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-fg/60">{f.msg}</span><textarea className="field min-h-24" value={v.msg} onChange={(e) => set("msg", e.target.value)} /></label>
      <label className="flex items-start gap-3 text-sm text-fg/70 sm:col-span-2"><input type="checkbox" className="mt-1 h-4 w-4 accent-[#17b3a8]" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} />{f.consent}</label>
      {err && <p className="text-sm font-semibold text-clay sm:col-span-2">{f.err}</p>}
      <button disabled={st === "sending"} className="btn-dark sm:col-span-2 !py-4 text-base">{f.send} <Send size={17} /></button>
    </form>
  );
}

export default function Contact() {
  const { c, tr, ui } = useSite();
  const s = c.settings;
  const bg = c.hero.slides[1]?.image || c.hero.slides[0]?.image || "";
  const items = [
    { icon: Phone, label: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", href: waLink(s.whatsapp, "Hello! ") },
    s.email && { icon: Mail, label: s.email, href: `mailto:${s.email}` },
    s.instagram && { icon: Instagram, label: "Instagram", href: s.instagram },
    s.facebook && { icon: Facebook, label: "Facebook", href: s.facebook },
    s.telegram && { icon: Send, label: "Telegram", href: s.telegram },
  ].filter(Boolean) as { icon: typeof Phone; label: string; href: string }[];
  return (
    <section id="contact" className="scroll-mt-16 relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <SmartImg src={bg} className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-lapis/60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">{ui.ctaTitle.split(" ").slice(0, -1).join(" ")} <span className="italic text-gold">{ui.ctaTitle.split(" ").slice(-1)}</span></h2>
          <p className="mt-5 max-w-md text-lg text-white/75">{ui.ctaSub}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map(({ icon: I, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 backdrop-blur transition hover:border-gold hover:bg-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink transition group-hover:scale-110"><I size={18} /></span>
                <span className="truncate text-sm font-semibold">{label}</span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/50">{tr(s.address)}</p>
        </Reveal>
        <Reveal delay={0.1}><EnquiryForm /></Reveal>
      </div>
    </section>
  );
}
