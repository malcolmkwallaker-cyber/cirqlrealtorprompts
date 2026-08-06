import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Generation } from "../types";

interface LibraryState {
  favoriteSlugs: string[];
  generations: Generation[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  addGeneration: (generation: Generation) => void;
  updateGeneration: (id: string, patch: Partial<Generation>) => void;
  toggleGenerationFavorite: (id: string) => void;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      favoriteSlugs: [],
      generations: [],
      toggleFavorite: (slug) =>
        set((state) => ({
          favoriteSlugs: state.favoriteSlugs.includes(slug)
            ? state.favoriteSlugs.filter((s) => s !== slug)
            : [...state.favoriteSlugs, slug],
        })),
      isFavorite: (slug) => get().favoriteSlugs.includes(slug),
      addGeneration: (generation) =>
        set((state) => ({ generations: [generation, ...state.generations].slice(0, 100) })),
      updateGeneration: (id, patch) =>
        set((state) => ({
          generations: state.generations.map((g) => (g.id === id ? { ...g, ...patch, updatedAt: new Date().toISOString() } : g)),
        })),
      toggleGenerationFavorite: (id) =>
        set((state) => ({
          generations: state.generations.map((g) => (g.id === id ? { ...g, favorite: !g.favorite } : g)),
        })),
    }),
    { name: "cirql_library_v1" },
  ),
);
