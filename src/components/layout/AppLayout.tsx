import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileNav } from "./MobileNav";
import { ToastContainer } from "../ui/ToastContainer";
import { useHashScroll } from "../../lib/useHashScroll";

export function AppLayout() {
  useHashScroll();
  return (
    <>
      <a href="#main-content" className="sr-only-focusable fixed left-2 top-2 z-[999] rounded bg-teal-400 px-3 py-2 text-sm font-semibold text-slate-950">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
      <ToastContainer />
    </>
  );
}
