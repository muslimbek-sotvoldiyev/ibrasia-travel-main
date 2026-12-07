import { Link } from "react-router-dom";
import { useSite } from "@/lib/store";

export default function NotFound() {
  const { ui } = useSite();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center text-white pattern-zellige">
      <div className="font-display text-8xl font-semibold text-gold">404</div>
      <p className="mt-3 text-lg text-white/70">{ui.notFound}</p>
      <Link to="/" className="btn-gold mt-8">{ui.home}</Link>
    </div>
  );
}
