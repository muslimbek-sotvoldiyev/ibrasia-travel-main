import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteProvider, useSite } from "@/lib/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";
import Home from "@/pages/Home";
import TourPage from "@/pages/TourPage";
import NotFound from "@/pages/NotFound";

const Admin = lazy(() => import("@/pages/Admin"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const go = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      const t = setTimeout(go, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

function Seo() {
  const { c, tr } = useSite();
  useEffect(() => {
    document.title = `${c.settings.brand} — ${tr(c.settings.tagline)}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", tr(c.hero.subtitle));
  }, [c, tr]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const admin = pathname.startsWith("/admin");
  return (
    <>
      <Seo />
      <ScrollManager />
      {!admin && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tour/:id" element={<TourPage />} />
          <Route path="/admin/*" element={<Suspense fallback={<div className="p-10">…</div>}><Admin /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!admin && <Footer />}
      {!admin && <FloatingWA />}
    </>
  );
}

export default function App() {
  return <SiteProvider><Shell /></SiteProvider>;
}
