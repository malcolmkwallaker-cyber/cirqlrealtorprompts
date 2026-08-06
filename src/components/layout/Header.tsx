import { Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "./Logo";
import { Button, LinkButton } from "../ui/Button";
import { useUiStore } from "../../store/uiStore";
import { useAuthStore } from "../../store/authStore";

export const NAV_LINKS = [
  { label: "Product", href: "/" },
  { label: "Skills", href: "/skills" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function Header() {
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Cirql home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.href} className="text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <LinkButton to="/dashboard" variant="outline" size="sm">
              Dashboard
            </LinkButton>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
              Sign In
            </Button>
          )}
          <LinkButton to={user ? "/dashboard" : "/signup"} variant="primary" size="sm">
            {user ? "Try a Skill" : "Start Free"}
          </LinkButton>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-ink)] lg:hidden"
          aria-label="Open menu"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
