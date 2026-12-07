/** Yuklangan rasmni kichraytirib (JPEG) base64 ga aylantiradi — brauzer xotirasiga sig'ishi uchun. */
export function fileToDataUrl(file: File, maxW = 1600, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, maxW / img.width);
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * k);
      cv.height = Math.round(img.height * k);
      cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      resolve(cv.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("rasm o'qilmadi")); };
    img.src = url;
  });
}

export type VideoKind = { kind: "youtube" | "vimeo" | "instagram" | "tiktok" | "file" | "none"; src: string; /** havola turidan vertikal ekanligi ma'lum bo'lsa */ portrait?: boolean };
export function parseVideo(url: string): VideoKind {
  const u = (url || "").trim();
  if (!u) return { kind: "none", src: "" };
  const short = u.match(/youtube\.com\/shorts\/([\w-]{11})/);
  if (short) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${short[1]}?autoplay=1&rel=0&playsinline=1`, portrait: true };
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
  if (yt) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1` };
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: "vimeo", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  const ig = u.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/);
  if (ig) return { kind: "instagram", src: `https://www.instagram.com/reel/${ig[1]}/embed`, portrait: true };
  const tt = u.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (tt) return { kind: "tiktok", src: `https://www.tiktok.com/embed/v2/${tt[1]}`, portrait: true };
  return { kind: "file", src: u };
}

export type Orientation = "portrait" | "landscape";

export const uid = () => Math.random().toString(36).slice(2, 9);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 48) || uid();

export function waLink(num: string, text: string) {
  return `https://wa.me/${num.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
