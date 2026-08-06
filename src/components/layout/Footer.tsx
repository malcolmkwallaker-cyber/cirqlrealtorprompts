import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { COMPLIANCE_NOTICE } from "../../data/compliance";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-raised)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Logo size={30} />
            <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
              Skills built for agents who'd rather be closing than typing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <div className="mb-3 font-semibold text-[var(--color-ink)]">Product</div>
              <ul className="flex flex-col gap-2 text-[var(--color-ink-muted)]">
                <li><Link to="/skills" className="hover:text-[var(--color-ink)]">Skills Library</Link></li>
                <li><Link to="/#how-it-works" className="hover:text-[var(--color-ink)]">How It Works</Link></li>
                <li><Link to="/#pricing" className="hover:text-[var(--color-ink)]">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <div className="mb-3 font-semibold text-[var(--color-ink)]">Account</div>
              <ul className="flex flex-col gap-2 text-[var(--color-ink-muted)]">
                <li><Link to="/login" className="hover:text-[var(--color-ink)]">Sign In</Link></li>
                <li><Link to="/signup" className="hover:text-[var(--color-ink)]">Create Account</Link></li>
                <li><Link to="/dashboard" className="hover:text-[var(--color-ink)]">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <div className="mb-3 font-semibold text-[var(--color-ink)]">Support</div>
              <ul className="flex flex-col gap-2 text-[var(--color-ink-muted)]">
                <li><Link to="/#faq" className="hover:text-[var(--color-ink)]">FAQ</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-[var(--color-border)] pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-[var(--color-ink-faint)]">{COMPLIANCE_NOTICE}</p>
          <p className="mt-3 text-xs text-[var(--color-ink-faint)]">© {new Date().getFullYear()} Cirql. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
