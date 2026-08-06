import type { AccountType, User } from "../types";

/**
 * ⚠️ DEMO AUTHENTICATION — NOT SECURE, NOT FOR PRODUCTION.
 * ------------------------------------------------------------------
 * This layer exists only so the product can be demoed end-to-end
 * without a backend. It stores an unencrypted "session" in
 * localStorage and never verifies a real password against anything.
 * There is no password hashing, no server-side session, no email
 * verification, and no protection against tampering — anyone with
 * access to this browser's localStorage can grant themselves any
 * account type.
 *
 * TO REPLACE BEFORE PRODUCTION:
 * Swap this module for a real provider (Supabase Auth, Auth0, Clerk,
 * Firebase Auth, or a custom backend with hashed passwords + server
 * sessions/JWTs). Keep the exported function signatures the same
 * (signUp, signIn, signOut, getCurrentUser, updateAccountType) and the
 * rest of the app — AuthContext, guarded routes, the dashboard — will
 * keep working unchanged.
 */

const STORAGE_KEY = "cirql_demo_session_v1";

interface StoredSession {
  user: User;
}

function readSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
}

function writeSession(session: StoredSession | null) {
  if (!session) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

function makeId(): string {
  return `demo_${Math.random().toString(36).slice(2, 10)}`;
}

export function getCurrentUser(): User | null {
  return readSession()?.user ?? null;
}

/** Demo sign-up: no password is hashed or checked against anything real. */
export async function signUp(name: string, email: string): Promise<User> {
  const user: User = {
    id: makeId(),
    name: name || email.split("@")[0],
    email,
    accountType: "demo",
    onboardingComplete: false,
    createdAt: new Date().toISOString(),
  };
  writeSession({ user });
  return user;
}

/** Demo sign-in: accepts any non-empty email/password pair. */
export async function signIn(email: string): Promise<User> {
  const existing = readSession();
  if (existing && existing.user.email === email) {
    return existing.user;
  }
  const user: User = {
    id: makeId(),
    name: email.split("@")[0],
    email,
    accountType: "demo",
    onboardingComplete: false,
    createdAt: new Date().toISOString(),
  };
  writeSession({ user });
  return user;
}

export async function requestPasswordReset(_email: string): Promise<void> {
  // Demo no-op — a real implementation sends a reset email from the server.
  return;
}

export function signOut(): void {
  writeSession(null);
}

export function updateAccountType(accountType: AccountType): User | null {
  const session = readSession();
  if (!session) return null;
  session.user.accountType = accountType;
  writeSession(session);
  return session.user;
}

export function markOnboardingComplete(): User | null {
  const session = readSession();
  if (!session) return null;
  session.user.onboardingComplete = true;
  writeSession(session);
  return session.user;
}
