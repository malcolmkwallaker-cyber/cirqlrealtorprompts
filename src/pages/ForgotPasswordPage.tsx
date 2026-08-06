import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2 } from "lucide-react";
import { TextField } from "../components/ui/FormField";
import { Button } from "../components/ui/Button";
import { DemoAuthNotice } from "../components/auth/DemoAuthNotice";
import { requestPasswordReset } from "../services/authService";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    await requestPasswordReset(email.trim());
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-bold text-[var(--color-ink)]">Reset your password</h1>
      <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">We'll send a reset link to your email.</p>

      <DemoAuthNotice />

      {sent ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-teal-400/25 bg-teal-400/[0.06] px-4 py-3 text-sm text-teal-200">
          <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
          If an account exists for {email || "that address"}, a reset link is on its way. (Demo — no email is actually sent.)
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <TextField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
          <Button type="submit" size="lg" disabled={loading}>
            <Mail size={16} /> {loading ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-[var(--color-ink-muted)]">
        <Link to="/login" className="font-semibold text-teal-300 hover:text-teal-200">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
