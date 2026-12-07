import { useLocation } from "react-router-dom";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Content, L, Lang, Theme } from "./types";
import { withUz } from "./uz";
import { DEFAULT_CONTENT } from "./defaults";
import { UI } from "./i18n";

/* ---------- IndexedDB (rasmlar base64 bo'lgani uchun localStorage yetmaydi) ---------- */
const DB = "ibrasia", STORE = "kv";
function idb(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbGet<T>(k: string): Promise<T | undefined> {
  try {
    const db = await idb();
    return await new Promise((res, rej) => {
      const q = db.transaction(STORE).objectStore(STORE).get(k);
      q.onsuccess = () => res(q.result as T);
      q.onerror = () => rej(q.error);
    });
  } catch { return undefined; }
}
async function idbSet(k: string, v: unknown) {
  try {
    const db = await idb();
    await new Promise<void>((res, rej) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(v, k);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  } catch { /* private mode */ }
}
async function idbDel(k: string) {
  try {
    const db = await idb();
    db.transaction(STORE, "readwrite").objectStore(STORE).delete(k);
  } catch { /* noop */ }
}

/* ---------- yordamchi ---------- */
function merge(base: Content, over: Partial<Content> | undefined): Content {
  if (!over) return withUz(base);
  return withUz({ ...base, ...over, settings: { ...base.settings, ...(over.settings || {}) }, hero: { ...base.hero, ...(over.hero || {}) } } as Content);
}

async function loadPublished(): Promise<Content> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}content.json`, { cache: "no-cache" });
    const ct = r.headers.get("content-type") || "";
    if (r.ok && ct.includes("json")) return merge(DEFAULT_CONTENT, await r.json());
  } catch { /* fallback */ }
  return DEFAULT_CONTENT;
}

interface Ctx {
  c: Content;
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  tr: (l: L | undefined) => string;
  ui: (typeof UI)["en"];
  /** admin */
  update: (fn: (draft: Content) => void) => void;
  replaceAll: (c: Content) => void;
  resetDraft: () => Promise<void>;
  hasDraft: boolean;
  ready: boolean;
}
const C = createContext<Ctx>(null as unknown as Ctx);
export const useSite = () => useContext(C);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [c, setC] = useState<Content>(DEFAULT_CONTENT);
  const [hasDraft, setHasDraft] = useState(false);
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem("ibrasia_lang") as Lang | null;
      if (s === "en" || s === "pl") return s;
    } catch { /* noop */ }
    const n = (navigator.language || "").toLowerCase();
    return n.startsWith("pl") ? "pl" : "en";
  });
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const s = localStorage.getItem("ibrasia_theme");
      if (s === "light" || s === "dark") return s;
    } catch { /* noop */ }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const toggleTheme = useCallback(() => {
    setThemeState((t) => {
      const n: Theme = t === "dark" ? "light" : "dark";
      try { localStorage.setItem("ibrasia_theme", n); } catch { /* noop */ }
      return n;
    });
  }, []);

  useEffect(() => {
    (async () => {
      const pub = await loadPublished();
      const draft = await idbGet<Content>("draft");
      if (draft) { setC(merge(pub, draft)); setHasDraft(true); } else setC(pub);
      setReady(true);
    })();
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // Admin panel doim yorug' rejimda; sayt — tanlangan rejimda
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  useEffect(() => {
    const dark = theme === "dark" && !isAdmin;
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0b1521" : "#0a1624");
  }, [theme, isAdmin]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("ibrasia_lang", l); } catch { /* noop */ }
  }, []);

  const persist = useCallback((next: Content) => { setC(next); setHasDraft(true); idbSet("draft", next); }, []);

  const timer = useRef<number | undefined>(undefined);
  const update = useCallback((fn: (d: Content) => void) => {
    setC((prev) => {
      const next = structuredClone(prev);
      fn(next);
      setHasDraft(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => idbSet("draft", next), 350);
      return next;
    });
  }, []);

  const resetDraft = useCallback(async () => {
    await idbDel("draft");
    setHasDraft(false);
    setC(await loadPublished());
  }, []);

  const value = useMemo<Ctx>(() => ({
    c, lang, setLang, theme, toggleTheme, ui: UI[lang],
    tr: (l) => (l ? l[lang] || l.en || l.pl || "" : ""),
    update, replaceAll: persist, resetDraft, hasDraft, ready,
  }), [c, lang, setLang, theme, toggleTheme, update, persist, resetDraft, hasDraft, ready]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
