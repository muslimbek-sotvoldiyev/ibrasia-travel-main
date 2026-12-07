import { useState } from "react";
import { Download, Expand } from "lucide-react";
import { useSite } from "@/lib/store";
import { Modal, Reveal, SectionHead, SmartImg } from "./ui";

export default function Glance() {
  const { c, tr, ui } = useSite();
  const [open, setOpen] = useState<string | null>(null);
  if (!c.posters.length) return null;
  const cur = c.posters.find((p) => p.id === open);
  return (
    <section className="relative overflow-hidden bg-page py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead kicker={ui.posters} title={ui.glance} />
        <div className="grid gap-6 md:grid-cols-2">
          {c.posters.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <button onClick={() => setOpen(p.id)} className="group relative block w-full overflow-hidden rounded-3xl bg-ink text-left shadow-xl">
                <SmartImg src={p.image} alt={tr(p.title)} className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[.22em] text-gold">{tr(p.caption)}</div>
                    <div className="mt-1 font-display text-2xl font-semibold">{tr(p.title)}</div>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-gold group-hover:text-ink"><Expand size={18} /></span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Modal open={!!cur} onClose={() => setOpen(null)} wide label={ui.close}>
        {cur && (
          <div className="overflow-hidden rounded-2xl bg-ink">
            <SmartImg src={cur.image} alt={tr(cur.title)} className="max-h-[78vh] w-full object-contain" />
            <div className="flex items-center justify-between p-4 text-white">
              <span className="font-display text-lg">{tr(cur.title)}</span>
              <a href={cur.image} target="_blank" rel="noreferrer" className="btn-gold !py-2"><Download size={15} /> {ui.posterOpen}</a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
