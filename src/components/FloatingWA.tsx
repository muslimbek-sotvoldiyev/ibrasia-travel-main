import { MessageCircle } from "lucide-react";
import { useSite } from "@/lib/store";
import { waLink } from "@/lib/media";

export default function FloatingWA() {
  const { c, ui } = useSite();
  return (
    <a href={waLink(c.settings.whatsapp, `Hello ${c.settings.brand}! `)} target="_blank" rel="noreferrer" aria-label={ui.wa} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-2xl shadow-black/30 transition hover:scale-105 md:px-5">
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
      <MessageCircle size={22} fill="currentColor" /> <span className="hidden sm:inline">{ui.wa}</span>
    </a>
  );
}
