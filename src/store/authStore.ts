import { create } from "zustand";
import type { AccountType, User } from "../types";
import * as authService from "../services/authService";

interface AuthState {
  user: User | null;
  hydrated: boolean;
  hydrate: () => void;
  signIn: (email: string) => Promise<User>;
  signUp: (name: string, email: string) => Promise<User>;
  signOut: () => void;
  setAccountType: (type: AccountType) => void;
  completeOnboarding: () => void;
}

/**
 * Thin wrapper around the demo auth service (see authService.ts for the
 * "not secure, not production" notice and the real-provider swap points).
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  hydrated: false,
  hydrate: () => set({ user: authService.getCurrentUser(), hydrated: true }),
  signIn: async (email) => {
    const user = await authService.signIn(email);
    set({ user });
    return user;
  },
  signUp: async (name, email) => {
    const user = await authService.signUp(name, email);
    set({ user });
    return user;
  },
  signOut: () => {
    authService.signOut();
    set({ user: null });
  },
  setAccountType: (accountType) => {
    const user = authService.updateAccountType(accountType);
    set({ user });
  },
  completeOnboarding: () => {
    const user = authService.markOnboardingComplete();
    set({ user });
  },
}));
