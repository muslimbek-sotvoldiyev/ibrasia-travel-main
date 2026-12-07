import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from "lucide-react";
import { LANGS, type L, type Lang } from "@/lib/types";
import { fileToDataUrl } from "@/lib/media";
import { SmartImg } from "@/components/ui";

const lab = "mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink/55";

export function T({ label, v, on, area, ph, type = "text" }: { label: string; v: string; on: (s: string) => void; area?: boolean; ph?: string; type?: string }) {
  return (
    <label className="block">
      <span className={lab}>{label}</span>
      {area ? <textarea className="field min-h-24" value={v} placeholder={ph} onChange={(e) => on(e.target.value)} /> : <input className="field" type={type} value={v} placeholder={ph} onChange={(e) => on(e.target.value)} />}
    </label>
  );
}

/** Ikki tilli maydon */
export function LT({ label, v, on, area }: { label: string; v: L; on: (l: L) => void; area?: boolean }) {
  const set = (k: Lang, s: string) => on({ ...v, [k]: s });
  return (
    <div>
      <span className={lab}>{label}</span>
      <div className="grid gap-2 md:grid-cols-3">
        {LANGS.map((k) => (
          <div key={k} className="relative">
            <span className="absolute left-3 top-2.5 z-10 rounded bg-ink/8 px-1.5 text-[10px] font-bold uppercase text-ink/50">{k}</span>
            {area ? <textarea className="field min-h-24 pt-8" value={v?.[k] ?? ""} onChange={(e) => set(k, e.target.value)} /> : <input className="field pl-11" value={v?.[k] ?? ""} onChange={(e) => set(k, e.target.value)} />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Img({ label, v, on }: { label: string; v: string; on: (s: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  async function pick(f?: File) {
    if (!f) return;
    setBusy(true);
    try { on(await fileToDataUrl(f)); } catch { alert("Rasmni o'qib bo'lmadi"); }
    setBusy(false);
  }
  return (
    <div>
      <span className={lab}>{label}</span>
      <div className="flex items-start gap-3">
        <SmartImg src={v} className="h-20 w-28 shrink-0 rounded-xl object-cover ring-1 ring-ink/10" />
        <div className="min-w-0 flex-1 space-y-2">
          <input className="field !py-2" placeholder="https://… yoki yuklang" value={v.startsWith("data:") ? "(yuklangan rasm)" : v} readOnly={v.startsWith("data:")} onChange={(e) => on(e.target.value)} />
          <div className="flex gap-2">
            <button type="button" onClick={() => ref.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-lapis"><ImagePlus size={14} />{busy ? "…" : "Rasm yuklash"}</button>
            {v && <button type="button" onClick={() => on("")} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-clay hover:bg-clay/10">Tozalash</button>}
          </div>
          <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
        </div>
      </div>
    </div>
  );
}

export function Card({ title, children, actions }: { title?: ReactNode; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/8">
      {(title || actions) && <div className="mb-4 flex items-center justify-between gap-3"><h3 className="font-display text-lg font-semibold">{title}</h3><div className="flex gap-1">{actions}</div></div>}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function RowActions({ i, n, move, del }: { i: number; n: number; move: (from: number, to: number) => void; del: () => void }) {
  const b = "rounded-lg p-1.5 text-ink/50 transition hover:bg-ink/5 hover:text-ink disabled:opacity-25";
  return (
    <>
      <button type="button" className={b} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label="Yuqoriga"><ArrowUp size={16} /></button>
      <button type="button" className={b} disabled={i === n - 1} onClick={() => move(i, i + 1)} aria-label="Pastga"><ArrowDown size={16} /></button>
      <button type="button" className={`${b} hover:!bg-clay/10 hover:!text-clay`} onClick={() => confirm("O'chirilsinmi?") && del()} aria-label="O'chirish"><Trash2 size={16} /></button>
    </>
  );
}

export function AddBtn({ on, children }: { on: () => void; children: ReactNode }) {
  return <button type="button" onClick={on} className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-turq hover:text-turq"><Plus size={16} />{children}</button>;
}

export function moveItem<X>(arr: X[], from: number, to: number) {
  const [x] = arr.splice(from, 1);
  arr.splice(to, 0, x);
}

/** L[] ro'yxati (highlights, included...) */
export function LList({ label, items, set }: { label: string; items: L[]; set: (a: L[]) => void }) {
  return (
    <div>
      <span className={lab}>{label}</span>
      <div className="space-y-2">
        {items.map((it, i) => (
          <div key={i} className="flex items-start gap-2 rounded-xl bg-ink/[.03] p-2">
            <div className="flex-1"><LT label="" v={it} on={(l) => set(items.map((x, k) => (k === i ? l : x)))} /></div>
            <RowActions i={i} n={items.length} move={(a, b) => { const c = [...items]; moveItem(c, a, b); set(c); }} del={() => set(items.filter((_, k) => k !== i))} />
          </div>
        ))}
        <AddBtn on={() => set([...items, { en: "", pl: "", uz: "" }])}>Qo'shish</AddBtn>
      </div>
    </div>
  );
}
