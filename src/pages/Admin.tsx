import { lazy, Suspense, useRef, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Download, ExternalLink, Lock, LogOut, RotateCcw, Upload } from "lucide-react";
import { useSite } from "@/lib/store";
import { uid } from "@/lib/media";
import { DEFAULT_CONTENT } from "@/lib/defaults";
import type { Content } from "@/lib/types";
import { AddBtn, Card, Img, LT, RowActions, T, moveItem } from "./AdminKit";

const AdminFull = lazy(() => import("./AdminFull"));

/* ------------------------------------------------------------------
   DIQQAT: bu login faqat brauzerda tekshiriladi (frontend-only sayt,
   backend yo'q) — ya'ni panelni begonalardan "yashiradi", lekin haqiqiy
   himoya emas. Xavfsizlik shundan: o'zgarishlar faqat shu brauzerda
   chernovik bo'lib turadi; saytga chiqishi uchun content.json faylini
   hostingga SIZ yuklaysiz.
   Login/parolni .env faylida o'zgartiring (.env.example ga qarang).
------------------------------------------------------------------- */
const USER = import.meta.env.VITE_ADMIN_USER || "admin";
const PASS = import.meta.env.VITE_ADMIN_PASSWORD || "ibrasia2026";
const KEY = "ibrasia_admin_ok";

const TABS = [["texts", "Matnlar"], ["images", "Rasmlar"], ["places", "Joylar va turlar"], ["videos", "Videolar"], ["publish", "Nashr"]] as const;
type Tab = (typeof TABS)[number][0];

function Login({ onOk }: { onOk: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (u.trim() === USER && p === PASS) {
      try { sessionStorage.setItem(KEY, "1"); } catch { /* noop */ }
      onOk();
    } else setErr(true);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#eef1f5] p-4 text-ink">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-ink/10">
        <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold"><Lock size={20} /></span><h1 className="font-display text-2xl font-semibold">Admin kirish</h1></div>
        <T label="Login" v={u} on={(v) => { setU(v); setErr(false); }} />
        <T label="Parol" type="password" v={p} on={(v) => { setP(v); setErr(false); }} />
        {err && <p className="text-sm font-semibold text-clay">Login yoki parol noto'g'ri</p>}
        <button className="btn-gold w-full justify-center">Kirish</button>
        <Link to="/" className="block text-center text-sm text-ink/55 hover:text-ink">← Saytga qaytish</Link>
      </form>
    </div>
  );
}

export default function Admin() {
  const [ok, setOk] = useState(() => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } });
  const { pathname } = useLocation();
  if (!ok) return <Login onOk={() => setOk(true)} />;
  const logout = () => { try { sessionStorage.removeItem(KEY); } catch { /* noop */ } setOk(false); };
  if (pathname.startsWith("/admin/full")) return <Suspense fallback={<div className="p-10">…</div>}><AdminFull /></Suspense>;
  return <Panel logout={logout} />;
}

function Panel({ logout }: { logout: () => void }) {
  const { c, update, replaceAll, resetDraft, hasDraft } = useSite();
  const [tab, setTab] = useState<Tab>("texts");
  const [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const bulk = useRef<HTMLInputElement>(null);
  const blank = { en: "", pl: "", uz: "" };

  const exportJson = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" }));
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

  const imgGrid = "grid gap-5 sm:grid-cols-2";
  return (
    <div className="min-h-screen bg-[#eef1f5] text-ink">
      <div className="sticky top-0 z-30 flex flex-wrap items-center gap-3 bg-ink px-4 py-3 text-white shadow-lg">
        <span className="font-display text-lg font-semibold">{c.settings.brand} · Admin</span>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${hasDraft ? "bg-gold text-ink" : "bg-white/15"}`}>{hasDraft ? "O'zgarishlar bor (hali nashr etilmagan)" : "Nashr etilgan holat"}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <Link to="/" target="_blank" className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"><ExternalLink size={15} />Sayt</Link>
          <button onClick={exportJson} className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-sm font-bold text-ink"><Download size={15} />content.json</button>
          <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"><LogOut size={15} />Chiqish</button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-5 p-4 md:p-6">
        <nav className="no-scrollbar flex gap-1 overflow-x-auto">
          {TABS.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${tab === k ? "bg-ink text-white" : "bg-white text-ink/70 hover:bg-white/70"}`}>{l}</button>)}
        </nav>

        {tab === "texts" && (
          <>
            <Card title="Bosh ekran">
              <LT label="Yuqori yozuv" v={c.hero.eyebrow} on={(v) => update((d) => { d.hero.eyebrow = v; })} />
              <LT label="Sarlavha (oxirgi 2 so'z oltin rangda)" v={c.hero.title} on={(v) => update((d) => { d.hero.title = v; })} />
              <LT area label="Tavsif" v={c.hero.subtitle} on={(v) => update((d) => { d.hero.subtitle = v; })} />
              <LT label="Asosiy tugma" v={c.hero.ctaPrimary} on={(v) => update((d) => { d.hero.ctaPrimary = v; })} />
              <LT label="Ikkinchi tugma" v={c.hero.ctaSecondary} on={(v) => update((d) => { d.hero.ctaSecondary = v; })} />
            </Card>
            <Card title="Raqamlar (bosh ekranda birinchi 4 tasi)">
              {c.facts.map((f, i) => (
                <div key={f.id} className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                  <T label="Qiymat" v={f.value} on={(v) => update((d) => { d.facts[i].value = v; })} />
                  <LT label="Izoh" v={f.label} on={(v) => update((d) => { d.facts[i].label = v; })} />
                </div>
              ))}
            </Card>
            <Card title="Kompaniya va aloqa">
              <LT label="Shior" v={c.settings.tagline} on={(v) => update((d) => { d.settings.tagline = v; })} />
              <div className="grid gap-4 sm:grid-cols-2">
                <T label="Telefon (ko'rinadigan)" v={c.settings.phone} on={(v) => update((d) => { d.settings.phone = v; })} />
                <T label="WhatsApp (faqat raqamlar)" v={c.settings.whatsapp} on={(v) => update((d) => { d.settings.whatsapp = v.replace(/\D/g, ""); })} />
                <T label="Email" v={c.settings.email} on={(v) => update((d) => { d.settings.email = v; })} />
                <T label="Telegram" v={c.settings.telegram} on={(v) => update((d) => { d.settings.telegram = v; })} />
                <T label="Instagram" v={c.settings.instagram} on={(v) => update((d) => { d.settings.instagram = v; })} />
                <T label="Facebook" v={c.settings.facebook} on={(v) => update((d) => { d.settings.facebook = v; })} />
              </div>
            </Card>
            <Card title="«Sayohat bir nazarda» plakatlari">
              {c.posters.map((p, i) => (
                <div key={p.id} className="grid gap-3 md:grid-cols-2">
                  <LT label={`Sarlavha ${i + 1}`} v={p.title} on={(v) => update((d) => { d.posters[i].title = v; })} />
                  <LT label="Izoh" v={p.caption} on={(v) => update((d) => { d.posters[i].caption = v; })} />
                </div>
              ))}
            </Card>
          </>
        )}

        {tab === "images" && (
          <>
            <p className="rounded-xl bg-gold/20 p-4 text-sm">Rasmni almashtirish: «Yuklash» tugmasi yoki https:// havola. Yuklangan rasmlar avtomatik siqiladi.</p>
            <Card title="Bosh ekran slaydlari" actions={<button type="button" onClick={() => update((d) => { d.hero.slides.push({ id: uid(), image: "", kicker: { ...blank }, alt: { ...blank } }); })} className="rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white">+ Slayd</button>}>
              <div className="space-y-4">{c.hero.slides.map((s, i) => (
                <div key={s.id} className="flex items-start gap-2 rounded-xl bg-ink/[.03] p-3">
                  <div className="min-w-0 flex-1 space-y-3">
                    <Img label={`Slayd ${i + 1}`} v={s.image} on={(v) => update((d) => { d.hero.slides[i].image = v; })} />
                    <LT label="Rasm ustidagi yozuv" v={s.kicker} on={(v) => update((d) => { d.hero.slides[i].kicker = v; })} />
                  </div>
                  <RowActions i={i} n={c.hero.slides.length} move={(x, y) => update((d) => moveItem(d.hero.slides, x, y))} del={() => update((d) => { d.hero.slides.splice(i, 1); })} />
                </div>
              ))}</div>
            </Card>
            <Card title="«Sayohat bir nazarda» plakatlari" actions={<button type="button" onClick={() => update((d) => { d.posters.push({ id: uid(), title: { ...blank }, caption: { ...blank }, image: "" }); })} className="rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white">+ Plakat</button>}>
              <div className="space-y-4">{c.posters.map((p, i) => (
                <div key={p.id} className="flex items-start gap-2">
                  <div className="flex-1"><Img label={p.title.en || `Plakat ${i + 1}`} v={p.image} on={(v) => update((d) => { d.posters[i].image = v; })} /></div>
                  <RowActions i={i} n={c.posters.length} move={(x, y) => update((d) => moveItem(d.posters, x, y))} del={() => update((d) => { d.posters.splice(i, 1); })} />
                </div>
              ))}</div>
            </Card>
            <Card title="Turlar (asosiy rasm)">
              <div className={imgGrid}>{c.tours.map((t, i) => <Img key={t.id} label={t.title.en || `Tur ${i + 1}`} v={t.image} on={(v) => update((d) => { d.tours[i].image = v; })} />)}</div>
            </Card>
            {c.tours.map((t, ti) => (
              <Card key={t.id} title={`Tur galereyasi: ${t.title.en}`} actions={<button type="button" onClick={() => update((d) => { d.tours[ti].gallery.push(""); })} className="rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white">+ Rasm</button>}>
                <div className={imgGrid}>{t.gallery.map((g, k) => (
                  <div key={k} className="flex items-start gap-1"><div className="min-w-0 flex-1"><Img label={`Rasm ${k + 1}`} v={g} on={(v) => update((d) => { d.tours[ti].gallery[k] = v; })} /></div>
                    <button type="button" aria-label="O'chirish" onClick={() => update((d) => { d.tours[ti].gallery.splice(k, 1); })} className="rounded-lg p-1.5 text-clay hover:bg-clay/10">✕</button></div>
                ))}</div>
              </Card>
            ))}
            <Card title="Joylar">
              <div className={imgGrid}>{c.places.map((p, i) => <Img key={p.id} label={p.name.en || `Joy ${i + 1}`} v={p.image} on={(v) => update((d) => { d.places[i].image = v; })} />)}</div>
            </Card>
            <Card title="Video muqovalari">
              <div className={imgGrid}>{c.videos.map((v, i) => <Img key={v.id} label={v.title.en || `Video ${i + 1}`} v={v.poster} on={(x) => update((d) => { d.videos[i].poster = x; })} />)}</div>
            </Card>
            <Card title="Galereya" actions={<button disabled={busy} onClick={() => bulk.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white"><Upload size={14} />{busy ? "Yuklanmoqda…" : "Ko'p rasm qo'shish"}</button>}>
              <input ref={bulk} type="file" multiple accept="image/*" hidden onChange={async (e) => {
                const fs = Array.from(e.target.files || []);
                setBusy(true);
                const { fileToDataUrl } = await import("@/lib/media");
                for (const f of fs) {
                  const src = await fileToDataUrl(f);
                  const n = f.name.replace(/\.\w+$/, "");
                  update((d) => { d.gallery.unshift({ id: uid(), src, category: "journey", caption: { en: n, pl: n, uz: n } }); });
                }
                setBusy(false); e.target.value = "";
              }} />
              <div className="space-y-4">
                {c.gallery.map((g, i) => (
                  <div key={g.id} className="flex items-start gap-2">
                    <div className="flex-1"><Img label={g.caption.en || `Rasm ${i + 1}`} v={g.src} on={(v) => update((d) => { d.gallery[i].src = v; })} /></div>
                    <RowActions i={i} n={c.gallery.length} move={(a, b) => update((d) => moveItem(d.gallery, a, b))} del={() => update((d) => { d.gallery.splice(i, 1); })} />
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {tab === "places" && (
          <>
            <Card title="Joylar">
              {c.places.map((p, i) => (
                <div key={p.id} className="space-y-3 rounded-xl bg-ink/[.03] p-4">
                  <b className="text-sm">{p.country === "uzbekistan" ? "🇺🇿" : "🇰🇬"} {p.name.en}</b>
                  <LT label="Nomi" v={p.name} on={(v) => update((d) => { d.places[i].name = v; })} />
                  <LT label="Qisqa sarlavha" v={p.subtitle} on={(v) => update((d) => { d.places[i].subtitle = v; })} />
                  <LT area label="Tavsif" v={p.text} on={(v) => update((d) => { d.places[i].text = v; })} />
                </div>
              ))}
            </Card>
            <Card title="Turlar">
              {c.tours.map((t, i) => (
                <div key={t.id} className="space-y-3 rounded-xl bg-ink/[.03] p-4">
                  <LT label="Nomi" v={t.title} on={(v) => update((d) => { d.tours[i].title = v; })} />
                  <LT label="Qisqa sarlavha" v={t.tagline} on={(v) => update((d) => { d.tours[i].tagline = v; })} />
                  <LT area label="Qisqa tavsif" v={t.summary} on={(v) => update((d) => { d.tours[i].summary = v; })} />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <T label="Kunlar" type="number" v={String(t.days)} on={(v) => update((d) => { d.tours[i].days = +v || 1; })} />
                    <T label="Narx (bo'sh = so'rov bo'yicha)" v={t.price} on={(v) => update((d) => { d.tours[i].price = v; })} />
                    <T label="Guruh hajmi" v={t.groupSize} on={(v) => update((d) => { d.tours[i].groupSize = v; })} />
                  </div>
                </div>
              ))}
              <p className="text-sm text-ink/60">Kun-ma-kun dastur, «narxga kiradi», FAQ va sharhlar uchun: <Link to="/admin/full" className="font-semibold text-lapis underline">kengaytirilgan panel</Link>.</p>
            </Card>
          </>
        )}

        {tab === "videos" && (
          <>
            <p className="rounded-xl bg-gold/20 p-4 text-sm">Hozir saytda faqat <b>vertikal (9:16)</b> videolar ko'rsatiladi, bosh ekrandan keyin. YouTube Shorts, Instagram Reels, TikTok yoki .mp4 havolasini qo'ying. Gorizontal videolar vaqtincha o'chirilgan.</p>
            <Card title="Bosh ekran videosi (ixtiyoriy)">
              <T label="Video havolasi" v={c.hero.video ?? ""} on={(v) => update((d) => { d.hero.video = v; })} ph="/videos/hero.mp4" />
            </Card>
            {c.videos.map((v, i) => (
              <Card key={v.id} title={v.title.en || "Video"} actions={<RowActions i={i} n={c.videos.length} move={(a, b) => update((d) => moveItem(d.videos, a, b))} del={() => update((d) => { d.videos.splice(i, 1); })} />}>
                <LT label="Sarlavha" v={v.title} on={(x) => update((d) => { d.videos[i].title = x; })} />
                <T label="Video havolasi" v={v.url} on={(x) => update((d) => { d.videos[i].url = x; })} ph="https://youtube.com/shorts/…  |  instagram.com/reel/…  |  /videos/a.mp4" />
                <Img label="Muqova rasmi" v={v.poster} on={(x) => update((d) => { d.videos[i].poster = x; })} />
              </Card>
            ))}
            <AddBtn on={() => update((d) => { d.videos.push({ id: uid(), title: { ...blank }, url: "", poster: "", orientation: "portrait" }); })}>Video qo'shish</AddBtn>
          </>
        )}

        {tab === "publish" && (
          <>
            <Card title="O'zgarishlarni hamma ko'rishi uchun">
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                <li>Panelda matn va rasmlarni o'zgartiring. O'zgarishlar <b>faqat shu brauzerda</b> saqlanadi.</li>
                <li><b>«content.json»</b> tugmasini bosib faylni yuklab oling.</li>
                <li>Faylni hosting ildizidagi <code>content.json</code> (yoki loyihada <code>public/content.json</code>) ustiga yuklang. Qayta build shart emas.</li>
              </ol>
              <div className="flex flex-wrap gap-2">
                <button onClick={exportJson} className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white"><Download size={16} />Eksport</button>
                <button onClick={() => file.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-lapis px-4 py-2.5 text-sm font-semibold text-white"><Upload size={16} />Import</button>
                <button onClick={() => confirm("Barcha o'zgarishlar bekor qilinadi. Davom etasizmi?") && resetDraft()} className="inline-flex items-center gap-2 rounded-xl bg-clay px-4 py-2.5 text-sm font-semibold text-white"><RotateCcw size={16} />Bekor qilish</button>
                <input ref={file} type="file" accept="application/json" hidden onChange={(e) => { importJson(e.target.files?.[0]); e.target.value = ""; }} />
              </div>
            </Card>
            <p className="text-sm text-ink/60">Login/parol <code>.env</code> faylida: <code>VITE_ADMIN_USER</code>, <code>VITE_ADMIN_PASSWORD</code>. Bu faqat panelni yashiradi (backend yo'q), shuning uchun parolni murakkab qiling va ommaga bermang.</p>
          </>
        )}
      </div>
    </div>
  );
}
