import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { NAV_LINKS } from "./Header";
import { Logo } from "./Logo";
import { Button, LinkButton } from "../ui/Button";
import { useUiStore } from "../../store/uiStore";
import { useAuthStore } from "../../store/authStore";
import { useDialog } from "../../lib/useDialog";

export function MobileNav() {
  const open = useUiStore((s) => s.mobileNavOpen);
  const setOpen = useUiStore((s) => s.setMobileNavOpen);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const containerRef = useDialog(open, () => setOpen(false));

  if (!open) return null;

  function close() {
    setOpen(false);
  }

  return createPortal(
    <div className="fixed inset-0 z-[110] lg:hidden" role="presentation">
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in" onClick={close} aria-hidden="true" />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] animate-scale-in"
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo size={30} />
          <button type="button" onClick={close} aria-label="Close menu" className="rounded-full p-1.5 text-[var(--color-ink-faint)] hover:text-[var(--color-ink)]">
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Primary" className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={close}
              className="rounded-lg px-3 py-3 text-base font-medium text-[var(--color-ink)] hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 pt-6">
          {user ? (
            <LinkButton to="/dashboard" variant="outline" onClick={close}>
              Dashboard
            </LinkButton>
          ) : (
            <Button variant="outline" onClick={() => { close(); navigate("/login"); }}>
              Sign In
            </Button>
          )}
          <LinkButton to={user ? "/skills" : "/signup"} variant="primary" onClick={close}>
            {user ? "Try a Skill" : "Start Free"}
          </LinkButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}
