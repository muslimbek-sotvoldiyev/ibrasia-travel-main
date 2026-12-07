import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Volume2, VolumeX } from "lucide-react";
import { useSite } from "@/lib/store";
import { DEFAULT_CONTENT } from "@/lib/defaults";
import { Modal, SectionHead, SmartImg } from "./ui";
import { parseVideo, type Orientation } from "@/lib/media";
import type { VideoItem } from "@/lib/types";

/** Video vertikal (9:16) yoki gorizontal ekanini aniqlaydi: admin tanlovi → havola turi → fayl metadata → poster o'lchami */
export function useOrientation(v: VideoItem): Orientation {
  const kind = parseVideo(v.url);
  const explicit = v.orientation && v.orientation !== "auto" ? v.orientation : null;
  const [auto, setAuto] = useState<Orientation | null>(null);

  useEffect(() => {
    setAuto(null);
    if (explicit || kind.portrait) return;
    let dead = false;
    const done = (w: number, h: number) => { if (!dead && w && h) setAuto(h > w ? "portrait" : "landscape"); };
    let el: HTMLVideoElement | null = null;
    if (kind.kind === "file") {
      el = document.createElement("video");
      el.preload = "metadata";
      el.muted = true;
      el.onloadedmetadata = () => done(el!.videoWidth, el!.videoHeight);
      el.onerror = () => { if (v.poster) fromPoster(); };
      el.src = kind.src;
    } else if (v.poster) fromPoster();
    function fromPoster() {
      const im = new Image();
      im.onload = () => done(im.naturalWidth, im.naturalHeight);
      im.src = v.poster;
    }
    return () => { dead = true; if (el) { el.onloadedmetadata = null; el.onerror = null; el.removeAttribute("src"); } };
  }, [v.url, v.poster, explicit, kind.kind, kind.portrait, kind.src]);

  return explicit ?? (kind.portrait ? "portrait" : auto ?? "landscape");
}

export function VideoPlayer({ url, orientation }: { url: string; orientation: Orientation }) {
  const v = parseVideo(url);
  const portrait = orientation === "portrait";
  if (v.kind === "file")
    return <video src={v.src} controls autoPlay playsInline className="mx-auto max-h-[82svh] w-full rounded-2xl bg-black object-contain" />;
  if (v.kind === "none") return null;
  return <iframe src={v.src} title="video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className={`w-full rounded-2xl bg-black ${portrait ? "mx-auto aspect-[9/16] max-h-[82svh]" : "aspect-video"}`} />;
}

/** Ko'rinmas detektor: orientatsiyani aniqlab, ota komponentga xabar beradi */
function Detector({ v, onOri }: { v: VideoItem; onOri: (id: string, o: Orientation) => void }) {
  const ori = useOrientation(v);
  useEffect(() => onOri(v.id, ori), [v.id, ori, onOri]);
  return null;
}

/** Slayddagi faol video ovoz bilan o'ynaydi; brauzer bloklasa, modal ichida foydalanuvchi bosib boshlashi mumkin. */
function Slide({ v, active, play, muted, single, onEnded, onOpen }: { v: VideoItem; active: boolean; play: boolean; muted: boolean; single: boolean; onEnded: () => void; onOpen: () => void }) {
  const { tr, ui } = useSite();
  const k = parseVideo(v.url);
  const ref = useRef<HTMLVideoElement>(null);
  const live = active && play;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = muted;
    if (live) el.play().catch(() => { /* brauzer to'sdi — poster ko'rinadi */ });
    else { el.pause(); if (!active) { try { el.currentTime = 0.1; } catch { /* noop */ } } }
  }, [live, active, muted]);

  const embed = live && (k.kind === "youtube" || k.kind === "vimeo")
    ? k.src + (k.kind === "youtube" ? "&mute=0&controls=0&modestbranding=1" : "&muted=0&background=0")
    : "";

  return (
    <button type="button" onClick={onOpen} aria-label={`${ui.watch}: ${tr(v.title)}`} className="absolute inset-0 block overflow-hidden rounded-[1.75rem] bg-ink text-left shadow-2xl ring-1 ring-white/15">
      {k.kind === "file" ? (
        <video ref={ref} src={`${k.src}#t=0.1`} poster={v.poster || undefined} muted={muted} playsInline loop={single} preload={active ? "auto" : "metadata"} onEnded={onEnded} onError={onEnded} className="h-full w-full object-cover" />
      ) : embed ? (
        <iframe src={embed} title={tr(v.title)} allow="autoplay; encrypted-media" className="pointer-events-none h-full w-full scale-[1.02] border-0" />
      ) : (
        <SmartImg src={v.poster} alt={tr(v.title)} className={`h-full w-full object-cover ${live ? "animate-kenburns" : ""}`} />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-5 text-white">
        <h3 className="font-display text-lg font-semibold leading-tight">{tr(v.title)}</h3>
        {k.kind === "none" ? <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{ui.soon}</span> : <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-ink"><Expand size={16} /></span>}
      </div>
    </button>
  );
}

export default function Videos() {
  const { c, ui, tr } = useSite();
  // Eski brauzer draftlarida videos.url bo'sh bo'lishi mumkin; bunday draft
  // default videolarni yashirib qo'ymasligi uchun lokal videolarni ko'rsatamiz.
  const localVideoPaths = new Set(DEFAULT_CONTENT.videos.map((v) => v.url));
  const configuredLocalVideos = c.videos.filter((v) => localVideoPaths.has(v.url));
  const videos = configuredLocalVideos.length ? configuredLocalVideos : DEFAULT_CONTENT.videos;
  const [open, setOpen] = useState<string | null>(null);
  const [oris, setOris] = useState<Record<string, Orientation>>({});
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const [muted, setMuted] = useState(false);
  const sec = useRef<HTMLElement>(null);
  const inView = useInView(sec, { amount: 0.35 });
  const touch = useRef<number | null>(null);
  const setOri = useCallback((id: string, o: Orientation) => setOris((p) => (p[id] === o ? p : { ...p, [id]: o })), []);

  const oriOf = (v: VideoItem): Orientation => oris[v.id] ?? (v.orientation && v.orientation !== "auto" ? v.orientation : parseVideo(v.url).portrait ? "portrait" : "landscape");
  // Hozircha faqat vertikal videolar (gorizontallari pastdagi izohda)
  const port = videos.filter((v) => oriOf(v) === "portrait");
  const n = port.length;
  const cur = port[Math.min(idx, Math.max(n - 1, 0))];
  const curKind = cur ? parseVideo(cur.url).kind : "none";
  const modalVideo = videos.find((v) => v.id === open);

  const go = useCallback((d: number) => setIdx((i) => (n ? (i + d + n) % n : 0)), [n]);
  const running = inView && !hover && !open;

  // fayl-video: tugaganda o'tadi (onEnded). Qolganlari (YouTube, rasm, bo'sh) — taymer bilan.
  useEffect(() => {
    if (n < 2 || !running) return;
    const t = setTimeout(() => go(1), curKind === "file" ? 90000 : 7000);
    return () => clearTimeout(t);
  }, [idx, n, running, curKind, go]);

  if (!videos.length) return null;
  if (!n) return <>{videos.map((v) => <Detector key={v.id} v={v} onOri={setOri} />)}</>;

  return (
    <section ref={sec} id="videos" className="relative scroll-mt-16 overflow-hidden bg-night py-14 text-white md:py-20">
      <div className="pattern-zellige absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead light center kicker={ui.videosKicker} title={ui.videosTitle} />
        {videos.map((v) => <Detector key={v.id} v={v} onOri={setOri} />)}
      </div>

      <div
        className="relative mx-auto mt-2 aspect-[9/16] w-[62vw] max-w-[19rem] touch-pan-y select-none md:max-w-[21rem]"
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onPointerDown={(e) => { touch.current = e.clientX; }}
        onPointerUp={(e) => { if (touch.current !== null) { const d = e.clientX - touch.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); } touch.current = null; }}
      >
        {port.map((v, i) => {
          let off = i - idx;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const a = Math.abs(off);
          if (a > 2) return null;
          return (
            <motion.div key={v.id} className="absolute inset-0" style={{ zIndex: 10 - a }}
              initial={false}
              animate={{ x: `${off * 68}%`, scale: 1 - a * 0.13, opacity: a === 0 ? 1 : a === 1 ? 0.55 : 0.25 }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}>
              <Slide v={v} active={a === 0} play={running} muted={muted} single={n === 1} onEnded={() => go(1)} onOpen={() => (a === 0 ? setOpen(v.id) : setIdx(i))} />
              {a === 0 && curKind === "file" && (
                <button type="button" aria-label={ui.mute} onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); }} className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-white backdrop-blur hover:bg-ink/80">
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="relative mt-8 flex items-center justify-center gap-4">
          <button aria-label="Previous" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-ink"><ChevronLeft size={20} /></button>
          <div className="flex gap-2">
            {port.map((v, i) => <button key={v.id} aria-label={`${i + 1}`} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-gold" : "w-3 bg-white/35 hover:bg-white/70"}`} />)}
          </div>
          <button aria-label="Next" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold hover:text-ink"><ChevronRight size={20} /></button>
        </div>
      )}

      {/* GORIZONTAL VIDEOLAR — hozircha o'chirilgan. Qaytarish uchun: shu izohni olib tashlab, `land` ro'yxatidan
          kartalar chiqaring (eski versiyada 2 ustunli panjara edi). */}

      <Modal open={!!modalVideo} onClose={() => setOpen(null)} label={ui.close} className="max-w-none" style={{ width: "min(92vw, calc(82svh * 9 / 16))" }}>
        {modalVideo && <VideoPlayer url={modalVideo.url} orientation="portrait" />}
      </Modal>
    </section>
  );
}
