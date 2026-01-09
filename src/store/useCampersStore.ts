"use client";

import { create } from "zustand";
import { getCampers, type GetCampersParams } from "@/services/api";
import type { Camper, Filters } from "@/types/camper";

const FAVORITES_KEY = "traveltrucks:favorites";

function loadFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveFavorites(ids: string[]) {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

const defaultFilters: Filters = {
  location: "",
  form: "",
  equipment: {
    AC: false,
    bathroom: false,
    kitchen: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

type State = {
  campers: Camper[];
  page: number;
  limit: number;
  hasMore: boolean;

  isLoading: boolean;
  error: string | null;

  filters: Filters;

  favorites: string[];

  setLocation: (v: string) => void;
  setForm: (v: string) => void;
  toggleEquipment: (key: keyof Filters["equipment"]) => void;
  resetFilters: () => void;

  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;

  fetchCampers: (opts?: { reset?: boolean }) => Promise<void>;
};

export const useCampersStore = create<State>((set, get) => ({
  campers: [],
  page: 1,
  limit: 4,
  hasMore: true,

  isLoading: false,
  error: null,

  filters: defaultFilters,

  favorites: [],

  setLocation: (v) =>
    set((s) => ({
      filters: { ...s.filters, location: v },
    })),

  setForm: (v) =>
    set((s) => ({
      filters: { ...s.filters, form: v },
    })),

  toggleEquipment: (key) =>
    set((s) => ({
      filters: {
        ...s.filters,
        equipment: {
          ...s.filters.equipment,
          [key]: !s.filters.equipment[key],
        },
      },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  toggleFavorite: (id) => {
    const current = get().favorites.length ? get().favorites : loadFavorites();
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];

    set({ favorites: next });
    if (typeof window !== "undefined") saveFavorites(next);
  },

  isFavorite: (id) => {
    const favs = get().favorites.length ? get().favorites : loadFavorites();
    return favs.includes(id);
  },

  fetchCampers: async (opts) => {
    const reset = opts?.reset ?? false;

    // 1) якщо новий пошук — скидаємо попередні результати (вимога ТЗ)
    if (reset) {
      set({
        campers: [],
        page: 1,
        hasMore: true,
        error: null,
      });
    }

    const { page, limit, filters, campers, hasMore, isLoading } = get();
    if (isLoading) return;
    if (!hasMore) return;

    set({ isLoading: true, error: null });

    try {
      // 2) формуємо params для бекенду (фільтрація на бекенді)
      const params: GetCampersParams = {
        page,
        limit,
      };

      if (filters.location.trim()) params.location = filters.location.trim();
      if (filters.form.trim()) params.form = filters.form.trim();

      // equipment: додаємо тільки вибрані
      (Object.keys(filters.equipment) as (keyof Filters["equipment"])[]).forEach(
        (k) => {
          if (filters.equipment[k]) {
            params[k] = true;
          }
        }
      );

      const data = (await getCampers(params)) as Camper[];

      const nextCampers = reset ? data : [...campers, ...data];
      const nextHasMore = data.length === limit;

      set({
        campers: nextCampers,
        hasMore: nextHasMore,
        page: page + 1,
      });
    } catch (e: unknown) {
        const message =
        e instanceof Error ? e.message : "Failed to fetch campers";
        set({ error: message });
    } finally {
      set({ isLoading: false });
    }
  },
}));

// маленький хук для ініціалізації favorites з localStorage один раз
export function initFavoritesOnce() {
  if (typeof window === "undefined") return;
  const favs = loadFavorites();
  useCampersStore.setState({ favorites: favs });
}
