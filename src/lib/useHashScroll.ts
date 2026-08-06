import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the element matching the URL hash whenever the route/hash changes. */
export function useHashScroll() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);
}
