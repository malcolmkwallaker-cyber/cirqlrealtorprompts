import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { TextField } from "../components/ui/FormField";
import { Button } from "../components/ui/Button";
import { DemoAuthNotice } from "../components/auth/DemoAuthNotice";
import { useAuthStore } from "../store/authStore";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const signUp = useAuthStore((s) => s.signUp);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Fill in every field to create your account.");
      return;
    }
    setError("");
    setLoading(true);
    await signUp(name.trim(), email.trim());
    setLoading(false);
    navigate("/brand-setup", { replace: true });
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-bold text-[var(--color-ink)]">Start free with Cirql</h1>
      <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">Set up your account, then your brand profile.</p>

      <DemoAuthNotice />

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <TextField label="Full name" value={name} onChange={setName} placeholder="Jordan Ellis" required />
        <TextField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
        <TextField label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" required error={error} />
        <Button type="submit" size="lg" disabled={loading}>
          <UserPlus size={16} /> {loading ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-ink-muted)]">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-teal-300 hover:text-teal-200">
          Sign in
        </Link>
      </p>
    </div>
  );
}
