import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, ExternalLink, RotateCcw, Upload, Info } from "lucide-react";
import { useSite } from "@/lib/store";
import { slugify, uid } from "@/lib/media";
import { DEFAULT_CONTENT } from "@/lib/defaults";
import type { Content, Tour } from "@/lib/types";
import { AddBtn, Card, Img, LList, LT, RowActions, T, moveItem } from "./AdminKit";

const TABS = [
  ["general", "Umumiy / Kontaktlar"], ["hero", "Bosh ekran"], ["facts", "Raqamlar"], ["tours", "Turlar"], ["places", "Joylar"],
  ["gallery", "Galereya"], ["videos", "Videolar"], ["posters", "Plakatlar"], ["why", "Afzalliklar"], ["reviews", "Sharhlar"], ["faq", "FAQ"], ["publish", "Nashr qilish"],
] as const;
type Tab = (typeof TABS)[number][0];

export default function Admin() {
  const { c, update, replaceAll, resetDraft, hasDraft } = useSite();
  const [tab, setTab] = useState<Tab>("general");
  const file = useRef<HTMLInputElement>(null);
  const bulkRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [sel, setSel] = useState(0);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "content.json";
    a.click();
  };
  const importJson = async (f?: File) => {
    if (!f) return;
    try {
      const j = JSON.parse(await f.text()) as Content;
      if (!j.tours || !j.settings) throw new Error();
      replaceAll({ ...DEFAULT_CONTENT, ...j });
      alert("Import qilindi ✔");
    } catch { alert("Bu to'g'ri content.json emas"); }
  };

  const mv = <X,>(key: keyof Content) => (a: number, b: number) => update((d) => moveItem(d[key] as unknown as X[], a, b));
  const del = (key: keyof Content, i: number) => update((d) => (d[key] as unknown as unknown[]).splice(i, 1));

  return (
    <div className="min-h-screen bg-[#eef1f5] text-ink">
      <div className="sticky top-0 z-30 flex flex-wrap items-center gap-3 bg-ink px-4 py-3 text-white shadow-lg">
        <span className="font-display text-lg font-semibold">{c.settings.brand} · Admin</span>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${hasDraft ? "bg-gold text-ink" : "bg-white/15"}`}>{hasDraft ? "Chernovik saqlangan (shu brauzerda)" : "Nashr etilgan holat"}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <Link to="/admin" className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20">← Oddiy panel</Link>
          <Link to="/" target="_blank" className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"><ExternalLink size={15} />Saytni ko'rish</Link>
          <button onClick={exportJson} className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-sm font-bold text-ink hover:bg-[#f0b84a]"><Download size={15} />content.json yuklab olish</button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 p-4 md:grid-cols-[14rem_1fr] md:p-6">
        <nav className="no-scrollbar flex gap-1 overflow-x-auto md:sticky md:top-20 md:flex-col md:self-start">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${tab === k ? "bg-ink text-white" : "text-ink/70 hover:bg-white"}`}>{l}</button>
          ))}
        </nav>

        <div className="min-w-0 space-y-5">
          {tab === "general" && (
            <>
              <Card title="Kompaniya">
                <T label="Nomi" v={c.settings.brand} on={(v) => update((d) => { d.settings.brand = v; })} />
                <LT label="Shior (tagline)" v={c.settings.tagline} on={(v) => update((d) => { d.settings.tagline = v; })} />
                <LT label="Manzil / mamlakat" v={c.settings.address} on={(v) => update((d) => { d.settings.address = v; })} />
                <T label="Valyuta belgisi (narx oldida)" v={c.settings.currency} on={(v) => update((d) => { d.settings.currency = v; })} />
              </Card>
              <Card title="Aloqa">
                <div className="grid gap-4 sm:grid-cols-2">
                  <T label="Telefon (ko'rinadigan)" v={c.settings.phone} on={(v) => update((d) => { d.settings.phone = v; })} />
                  <T label="WhatsApp raqami (faqat raqamlar)" v={c.settings.whatsapp} on={(v) => update((d) => { d.settings.whatsapp = v.replace(/\D/g, ""); })} ph="48732958338" />
                  <T label="Email" v={c.settings.email} on={(v) => update((d) => { d.settings.email = v; })} />
                  <T label="Telegram havolasi" v={c.settings.telegram} on={(v) => update((d) => { d.settings.telegram = v; })} />
                  <T label="Instagram havolasi" v={c.settings.instagram} on={(v) => update((d) => { d.settings.instagram = v; })} />
                  <T label="Facebook havolasi" v={c.settings.facebook} on={(v) => update((d) => { d.settings.facebook = v; })} />
                </div>
              </Card>
              <Card title="Murojaatlar (forma) qayerga ketsin?">
                <T label="Webhook URL (Google Apps Script / Formspree …)" v={c.settings.webhookUrl} on={(v) => update((d) => { d.settings.webhookUrl = v; })} ph="https://script.google.com/macros/s/…/exec" />
                <p className="flex gap-2 text-sm text-ink/60"><Info size={16} className="mt-0.5 shrink-0" />Bo'sh qoldirilsa — mijoz formani to'ldirgach WhatsApp ochiladi va xabar tayyor holda yoziladi. Google Sheets'ga yig'ish uchun "Nashr qilish" bo'limiga qarang.</p>
              </Card>
            </>
          )}

          {tab === "hero" && (
            <>
              <Card title="Bosh ekran matnlari">
                <LT label="Yuqori yozuv (eyebrow)" v={c.hero.eyebrow} on={(v) => update((d) => { d.hero.eyebrow = v; })} />
                <LT label="Sarlavha (oxirgi 2 so'z oltin rangda)" v={c.hero.title} on={(v) => update((d) => { d.hero.title = v; })} />
                <LT area label="Tavsif" v={c.hero.subtitle} on={(v) => update((d) => { d.hero.subtitle = v; })} />
                <LT label="Asosiy tugma" v={c.hero.ctaPrimary} on={(v) => update((d) => { d.hero.ctaPrimary = v; })} />
                <LT label="Ikkinchi tugma (WhatsApp)" v={c.hero.ctaSecondary} on={(v) => update((d) => { d.hero.ctaSecondary = v; })} />
              </Card>
              <Card title="Bosh ekran videosi (ixtiyoriy)">
                <p className="rounded-xl bg-gold/20 p-3 text-sm">.mp4 / .webm havola kiriting (masalan <code>/videos/hero.mp4</code> — fayl <code>public/videos/</code> papkasida bo'lsin). Video bo'lsa, slayd-shou o'rniga video fon bo'ladi. <b>Vertikal (9:16) video</b> kompyuterda telefon ramkasida, telefonda esa butun ekranda ko'rinadi. Video yuklanmasa — slaydlar ko'rsatiladi.</p>
                <T label="Video havolasi" v={c.hero.video ?? ""} on={(v) => update((d) => { d.hero.video = v; })} ph="/videos/hero.mp4" />
                <T label="Telefon uchun alohida video (ixtiyoriy)" v={c.hero.videoMobile ?? ""} on={(v) => update((d) => { d.hero.videoMobile = v; })} ph="/videos/hero-vertical.mp4" />
              </Card>
              {c.hero.slides.map((s, i) => (
                <Card key={s.id} title={`Slayd ${i + 1}`} actions={<RowActions i={i} n={c.hero.slides.length} move={(a, b) => update((d) => moveItem(d.hero.slides, a, b))} del={() => update((d) => { d.hero.slides.splice(i, 1); })} />}>
                  <Img label="Rasm" v={s.image} on={(v) => update((d) => { d.hero.slides[i].image = v; })} />
                  <LT label="Yozuv (masalan UZBEKISTAN · SAMARKAND)" v={s.kicker} on={(v) => update((d) => { d.hero.slides[i].kicker = v; })} />
                  <LT label="Alt matn" v={s.alt} on={(v) => update((d) => { d.hero.slides[i].alt = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.hero.slides.push({ id: uid(), image: "", kicker: { en: "", pl: "", uz: "" }, alt: { en: "", pl: "", uz: "" } }); })}>Slayd qo'shish</AddBtn>
            </>
          )}

          {tab === "facts" && (
            <>
              {c.facts.map((f, i) => (
                <Card key={f.id} actions={<RowActions i={i} n={c.facts.length} move={mv("facts")} del={() => del("facts", i)} />}>
                  <T label="Qiymat (masalan 10 yoki 8+)" v={f.value} on={(v) => update((d) => { d.facts[i].value = v; })} />
                  <LT label="Izoh" v={f.label} on={(v) => update((d) => { d.facts[i].label = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.facts.push({ id: uid(), value: "", label: { en: "", pl: "", uz: "" } }); })}>Raqam qo'shish</AddBtn>
              <p className="text-sm text-ink/55">Bosh ekranda birinchi 4 tasi ko'rsatiladi.</p>
            </>
          )}

          {tab === "tours" && renderTours()}

          {tab === "places" && (
            <>
              {c.places.map((p, i) => (
                <Card key={p.id} title={`${p.country === "uzbekistan" ? "🇺🇿" : "🇰🇬"} ${p.name.en || "Yangi joy"}`} actions={<RowActions i={i} n={c.places.length} move={mv("places")} del={() => del("places", i)} />}>
                  <label className="block"><span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink/55">Mamlakat</span>
                    <select className="field" value={p.country} onChange={(e) => update((d) => { d.places[i].country = e.target.value as "uzbekistan" | "kyrgyzstan"; })}><option value="uzbekistan">Uzbekistan</option><option value="kyrgyzstan">Kyrgyzstan</option></select></label>
                  <LT label="Nomi" v={p.name} on={(v) => update((d) => { d.places[i].name = v; })} />
                  <LT label="Qisqa sarlavha" v={p.subtitle} on={(v) => update((d) => { d.places[i].subtitle = v; })} />
                  <LT area label="Tavsif" v={p.text} on={(v) => update((d) => { d.places[i].text = v; })} />
                  <Img label="Rasm" v={p.image} on={(v) => update((d) => { d.places[i].image = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.places.push({ id: uid(), country: "uzbekistan", name: { en: "", pl: "", uz: "" }, subtitle: { en: "", pl: "", uz: "" }, text: { en: "", pl: "", uz: "" }, image: "" }); })}>Joy qo'shish</AddBtn>
            </>
          )}

          {tab === "gallery" && (
            <>
              <p className="text-sm text-ink/60">Bir nechta rasmni birdaniga yuklash uchun pastdagi tugmani bosing.</p>
              {renderBulk()}
              <div className="grid gap-4 lg:grid-cols-2">
                {c.gallery.map((g, i) => (
                  <Card key={g.id} actions={<RowActions i={i} n={c.gallery.length} move={mv("gallery")} del={() => del("gallery", i)} />}>
                    <Img label="Rasm" v={g.src} on={(v) => update((d) => { d.gallery[i].src = v; })} />
                    <LT label="Izoh" v={g.caption} on={(v) => update((d) => { d.gallery[i].caption = v; })} />
                    <label className="block"><span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink/55">Kategoriya</span>
                      <select className="field" value={g.category} onChange={(e) => update((d) => { d.gallery[i].category = e.target.value as "uzbekistan"; })}><option value="uzbekistan">Uzbekistan</option><option value="kyrgyzstan">Kyrgyzstan</option><option value="journey">Journey</option></select></label>
                  </Card>
                ))}
              </div>
            </>
          )}

          {tab === "videos" && (
            <>
              <p className="rounded-xl bg-gold/20 p-4 text-sm">YouTube / Shorts / Vimeo / Instagram Reels / TikTok havolasini yoki to'g'ridan-to'g'ri <code>.mp4</code> havolani qo'ying. Vertikal videolar alohida qatorda, o'z o'lchamida (9:16) ko'rsatiladi. Havola bo'sh bo'lsa, saytda "Tez orada" yozuvi chiqadi.</p>
              {c.videos.map((v, i) => (
                <Card key={v.id} title={v.title.en || "Video"} actions={<RowActions i={i} n={c.videos.length} move={mv("videos")} del={() => del("videos", i)} />}>
                  <LT label="Sarlavha" v={v.title} on={(x) => update((d) => { d.videos[i].title = x; })} />
                  <T label="Video havolasi" v={v.url} on={(x) => update((d) => { d.videos[i].url = x; })} ph="https://youtu.be/…  |  youtube.com/shorts/…  |  instagram.com/reel/…  |  /videos/a.mp4" />
                  <label className="block"><span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink/55">Yo'nalishi</span>
                    <select className="field" value={v.orientation ?? "auto"} onChange={(e) => update((d) => { d.videos[i].orientation = e.target.value as "auto"; })}><option value="auto">Avtomatik aniqlash (tavsiya)</option><option value="landscape">Gorizontal (16:9)</option><option value="portrait">Vertikal (9:16 — Reels / Shorts / TikTok)</option></select></label>
                  <Img label="Muqova rasmi (poster)" v={v.poster} on={(x) => update((d) => { d.videos[i].poster = x; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.videos.push({ id: uid(), title: { en: "", pl: "", uz: "" }, url: "", poster: "", orientation: "auto" }); })}>Video qo'shish</AddBtn>
            </>
          )}

          {tab === "posters" && (
            <>
              {c.posters.map((p, i) => (
                <Card key={p.id} actions={<RowActions i={i} n={c.posters.length} move={mv("posters")} del={() => del("posters", i)} />}>
                  <LT label="Sarlavha" v={p.title} on={(v) => update((d) => { d.posters[i].title = v; })} />
                  <LT label="Izoh" v={p.caption} on={(v) => update((d) => { d.posters[i].caption = v; })} />
                  <Img label="Plakat rasmi" v={p.image} on={(v) => update((d) => { d.posters[i].image = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.posters.push({ id: uid(), title: { en: "", pl: "", uz: "" }, caption: { en: "", pl: "", uz: "" }, image: "" }); })}>Plakat qo'shish</AddBtn>
            </>
          )}

          {tab === "why" && (
            <>
              {c.why.map((w, i) => (
                <Card key={w.id} actions={<RowActions i={i} n={c.why.length} move={mv("why")} del={() => del("why", i)} />}>
                  <label className="block"><span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink/55">Ikonka</span>
                    <select className="field" value={w.icon} onChange={(e) => update((d) => { d.why[i].icon = e.target.value as "map"; })}>{["map", "users", "sparkles", "shield", "heart", "clock"].map((k) => <option key={k}>{k}</option>)}</select></label>
                  <LT label="Sarlavha" v={w.title} on={(v) => update((d) => { d.why[i].title = v; })} />
                  <LT area label="Matn" v={w.text} on={(v) => update((d) => { d.why[i].text = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.why.push({ id: uid(), icon: "sparkles", title: { en: "", pl: "", uz: "" }, text: { en: "", pl: "", uz: "" } }); })}>Qo'shish</AddBtn>
            </>
          )}

          {tab === "reviews" && (
            <>
              <p className="rounded-xl bg-gold/20 p-4 text-sm">Faqat haqiqiy mijozlar sharhlarini qo'shing. Hech narsa bo'lmasa, bo'lim saytda ko'rinmaydi.</p>
              {c.reviews.map((r, i) => (
                <Card key={r.id} actions={<RowActions i={i} n={c.reviews.length} move={mv("reviews")} del={() => del("reviews", i)} />}>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <T label="Ism" v={r.name} on={(v) => update((d) => { d.reviews[i].name = v; })} />
                    <T label="Qayerdan" v={r.from} on={(v) => update((d) => { d.reviews[i].from = v; })} />
                    <T label="Baho (1–5)" type="number" v={String(r.rating)} on={(v) => update((d) => { d.reviews[i].rating = Math.min(5, Math.max(1, +v || 5)); })} />
                  </div>
                  <LT area label="Sharh" v={r.text} on={(v) => update((d) => { d.reviews[i].text = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.reviews.push({ id: uid(), name: "", from: "", rating: 5, text: { en: "", pl: "", uz: "" } }); })}>Sharh qo'shish</AddBtn>
            </>
          )}

          {tab === "faq" && (
            <>
              {c.faq.map((f, i) => (
                <Card key={f.id} actions={<RowActions i={i} n={c.faq.length} move={mv("faq")} del={() => del("faq", i)} />}>
                  <LT label="Savol" v={f.q} on={(v) => update((d) => { d.faq[i].q = v; })} />
                  <LT area label="Javob" v={f.a} on={(v) => update((d) => { d.faq[i].a = v; })} />
                </Card>
              ))}
              <AddBtn on={() => update((d) => { d.faq.push({ id: uid(), q: { en: "", pl: "", uz: "" }, a: { en: "", pl: "", uz: "" } }); })}>Savol qo'shish</AddBtn>
            </>
          )}

          {tab === "publish" && (
            <>
              <Card title="O'zgarishlarni hamma ko'rishi uchun qanday nashr qilish">
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                  <li>Admin panelda hamma narsani tahrirlang — o'zgarishlar <b>faqat shu brauzerda</b> (chernovik) saqlanadi.</li>
                  <li><b>«content.json yuklab olish»</b> tugmasini bosing.</li>
                  <li>Yuklangan faylni sayt papkasidagi <code>public/content.json</code> (yoki hosting ildizidagi <code>content.json</code>) ustiga qo'ying. Qayta build kerak emas — hosting'ga faylni yuklash yetarli.</li>
                  <li>Boshqa kompyuter/telefon sahifani yangilasa, yangi kontentni ko'radi.</li>
                </ol>
                <p className="text-sm text-ink/60">Yuklangan rasmlar content.json ichiga joylanadi (siqilgan). Rasm ko'p bo'lsa fayl katta bo'ladi — shunda rasmlarni <code>public/img/</code> papkasiga qo'yib, havolani <code>/img/nom.jpg</code> deb yozish tavsiya etiladi.</p>
              </Card>
              <Card title="Fayl bilan ishlash">
                <div className="flex flex-wrap gap-2">
                  <button onClick={exportJson} className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white"><Download size={16} />Eksport</button>
                  <button onClick={() => file.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-lapis px-4 py-2.5 text-sm font-semibold text-white"><Upload size={16} />Import</button>
                  <button onClick={() => confirm("Chernovik o'chirilib, nashr etilgan holat qaytariladi. Davom etasizmi?") && resetDraft()} className="inline-flex items-center gap-2 rounded-xl bg-clay px-4 py-2.5 text-sm font-semibold text-white"><RotateCcw size={16} />Chernovikni tashlab yuborish</button>
                  <input ref={file} type="file" accept="application/json" hidden onChange={(e) => { importJson(e.target.files?.[0]); e.target.value = ""; }} />
                </div>
              </Card>
              <Card title="Formadan kelgan so'rovlarni Google Sheets'ga yig'ish">
                <ol className="list-decimal space-y-1.5 pl-5 text-sm">
                  <li>Yangi Google Sheet oching → Extensions → Apps Script.</li>
                  <li>Quyidagi kodni qo'ying, Deploy → Web app (Anyone) → URL'ni «Umumiy» bo'limidagi Webhook maydoniga yozing.</li>
                </ol>
                <pre className="overflow-x-auto rounded-xl bg-ink p-4 text-xs leading-relaxed text-white/90">{`function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    new Date(), d.name, d.phone, d.email, d.tourTitle, d.people, d.date, d.msg
  ]);
  return ContentService.createTextOutput("ok");
}`}</pre>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );

  function renderBulk() {
    const ref = bulkRef;
    return (
      <>
        <button disabled={busy} onClick={() => ref.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-turq px-5 py-3 text-sm font-bold text-white"><Upload size={16} />{busy ? "Yuklanmoqda…" : "Ko'p rasm yuklash"}</button>
        <input ref={ref} type="file" multiple accept="image/*" hidden onChange={async (e) => {
          const fs = Array.from(e.target.files || []);
          setBusy(true);
          const { fileToDataUrl } = await import("@/lib/media");
          for (const f of fs) {
            const src = await fileToDataUrl(f);
            update((d) => { d.gallery.unshift({ id: uid(), src, category: "journey", caption: { en: f.name.replace(/\.\w+$/, ""), pl: f.name.replace(/\.\w+$/, ""), uz: f.name.replace(/\.\w+$/, "") } }); });
          }
          setBusy(false);
          e.target.value = "";
        }} />
      </>
    );
  }

  function renderTours() {
    const i = Math.min(sel, c.tours.length - 1);
    const t = c.tours[i];
    const set = (fn: (x: Tour) => void) => update((d) => fn(d.tours[i]));
    return (
      <>
        <div className="flex flex-wrap gap-2">
          {c.tours.map((x, k) => <button key={x.id} onClick={() => setSel(k)} className={`rounded-xl px-4 py-2 text-sm font-semibold ${k === i ? "bg-ink text-white" : "bg-white"}`}>{x.title.en || "Yangi tur"}</button>)}
          <AddBtn on={() => { update((d) => { d.tours.push({ id: "tour-" + uid(), title: { en: "New journey", pl: "Nowa podróż", uz: "Yangi sayohat" }, tagline: { en: "", pl: "", uz: "" }, summary: { en: "", pl: "", uz: "" }, image: "", gallery: [], days: 7, countries: [], route: [], price: "", dates: { en: "", pl: "", uz: "" }, groupSize: "", level: { en: "", pl: "", uz: "" }, highlights: [], included: [], excluded: [], itinerary: [] }); }); setSel(c.tours.length); }}>Yangi tur</AddBtn>
        </div>
        {t && (
          <>
            <Card title="Asosiy" actions={<RowActions i={i} n={c.tours.length} move={(a, b) => { update((d) => moveItem(d.tours, a, b)); setSel(b); }} del={() => { update((d) => { d.tours.splice(i, 1); }); setSel(0); }} />}>
              <LT label="Nomi" v={t.title} on={(v) => set((x) => { x.title = v; })} />
              <LT label="Qisqa sarlavha" v={t.tagline} on={(v) => set((x) => { x.tagline = v; })} />
              <LT area label="Qisqa tavsif (kartada)" v={t.summary} on={(v) => set((x) => { x.summary = v; })} />
              <Img label="Asosiy rasm" v={t.image} on={(v) => set((x) => { x.image = v; })} />
              <div className="grid gap-4 sm:grid-cols-3">
                <T label="Kunlar soni" type="number" v={String(t.days)} on={(v) => set((x) => { x.days = +v || 1; })} />
                <T label="Narx (faqat raqam; bo'sh = so'rov bo'yicha)" v={t.price} on={(v) => set((x) => { x.price = v; })} />
                <T label="Guruh hajmi" v={t.groupSize} on={(v) => set((x) => { x.groupSize = v; })} ph="6–14" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <LT label="Sanalar" v={t.dates} on={(v) => set((x) => { x.dates = v; })} />
                <LT label="Qiyinlik darajasi" v={t.level} on={(v) => set((x) => { x.level = v; })} />
                <LT label="Belgi (masalan: Most popular)" v={t.badge ?? { en: "", pl: "", uz: "" }} on={(v) => set((x) => { x.badge = v.en || v.pl || v.uz ? v : undefined; })} />
                <label className="flex items-center gap-2 self-end text-sm font-semibold"><input type="checkbox" className="h-4 w-4" checked={!!t.featured} onChange={(e) => update((d) => { d.tours.forEach((y, k) => { y.featured = k === i && e.target.checked; }); })} />Xaritada birinchi ko'rsatilsin</label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <T label="Mamlakatlar (vergul bilan)" v={t.countries.join(", ")} on={(v) => set((x) => { x.countries = v.split(",").map((s) => s.trim()).filter(Boolean); })} />
                <T label="Marshrut shaharlari (vergul bilan, tartib bo'yicha)" v={t.route.join(", ")} on={(v) => set((x) => { x.route = v.split(",").map((s) => s.trim()).filter(Boolean); })} ph="Tashkent, Samarkand, Bukhara" />
              </div>
              <p className="text-xs text-ink/50">Xaritada ko'rinadigan shaharlar: Tashkent, Samarkand, Bukhara, Khiva, Nukus, Fergana, Bishkek, Issyk-Kul, Song-Kul, Ala-Archa, Skazka Canyon, Karakol, Osh.</p>
              <T label="URL manzili (slug)" v={t.id} on={(v) => set((x) => { x.id = slugify(v); })} />
            </Card>
            <Card title="Asosiy jihatlar"><LList label="Highlights" items={t.highlights} set={(a) => set((x) => { x.highlights = a; })} /></Card>
            <Card title="Dastur (kun-ma-kun)">
              {t.itinerary.map((dd, k) => (
                <div key={k} className="space-y-3 rounded-xl bg-ink/[.03] p-4">
                  <div className="flex items-center justify-between"><b className="text-sm">Kun {k + 1}</b><div className="flex"><RowActions i={k} n={t.itinerary.length} move={(a, b) => set((x) => moveItem(x.itinerary, a, b))} del={() => set((x) => { x.itinerary.splice(k, 1); })} /></div></div>
                  <LT label="Sarlavha" v={dd.title} on={(v) => set((x) => { x.itinerary[k].title = v; })} />
                  <LT area label="Matn" v={dd.text} on={(v) => set((x) => { x.itinerary[k].text = v; })} />
                  <T label="Joy (belgi)" v={dd.place ?? ""} on={(v) => set((x) => { x.itinerary[k].place = v; })} />
                </div>
              ))}
              <AddBtn on={() => set((x) => { x.itinerary.push({ title: { en: "", pl: "", uz: "" }, text: { en: "", pl: "", uz: "" }, place: "" }); })}>Kun qo'shish</AddBtn>
            </Card>
            <Card title="Narxga kiradi / kirmaydi">
              <LList label="Included" items={t.included} set={(a) => set((x) => { x.included = a; })} />
              <LList label="Not included" items={t.excluded} set={(a) => set((x) => { x.excluded = a; })} />
            </Card>
            <Card title="Tur galereyasi">
              {t.gallery.map((g, k) => (
                <div key={k} className="flex items-start gap-2"><div className="flex-1"><Img label={`Rasm ${k + 1}`} v={g} on={(v) => set((x) => { x.gallery[k] = v; })} /></div><RowActions i={k} n={t.gallery.length} move={(a, b) => set((x) => moveItem(x.gallery, a, b))} del={() => set((x) => { x.gallery.splice(k, 1); })} /></div>
              ))}
              <AddBtn on={() => set((x) => { x.gallery.push(""); })}>Rasm qo'shish</AddBtn>
            </Card>
          </>
        )}
      </>
    );
  }
}
