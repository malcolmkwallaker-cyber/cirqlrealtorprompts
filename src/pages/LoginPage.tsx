import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { TextField } from "../components/ui/FormField";
import { Button } from "../components/ui/Button";
import { DemoAuthNotice } from "../components/auth/DemoAuthNotice";
import { useAuthStore } from "../store/authStore";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter an email and password to continue.");
      return;
    }
    setError("");
    setLoading(true);
    await signIn(email.trim());
    setLoading(false);
    navigate(from, { replace: true });
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-bold text-[var(--color-ink)]">Sign in to Cirql</h1>
      <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">Pick up where you left off.</p>

      <DemoAuthNotice />

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <TextField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
        <TextField label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" required error={error} />
        <div className="text-right">
          <Link to="/forgot-password" className="text-xs font-medium text-teal-300 hover:text-teal-200">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="lg" disabled={loading}>
          <LogIn size={16} /> {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-ink-muted)]">
        New to Cirql?{" "}
        <Link to="/signup" className="font-semibold text-teal-300 hover:text-teal-200">
          Create an account
        </Link>
      </p>
    </div>
  );
}
