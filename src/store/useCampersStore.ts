"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Camper, GetCampersParams } from "@/types/camper";
import { getCampers } from "@/services/api";

type Filters = {
  location: string;
  form: "" | "Van" | "Fully Integrated" | "Alcove";
  equipment: {
    AC: boolean;
    kitchen: boolean;
    bathroom: boolean;
    TV: boolean;
    radio: boolean;
    refrigerator: boolean;
    microwave: boolean;
    gas: boolean;
    water: boolean;
  };
};

type CampersState = {
  items: Camper[];
  total: number;
  page: number;
  limit: number;

  isLoading: boolean;
  error: string | null;

  filters: Filters;
  favorites: Record<string, boolean>;

  // computed helpers
  hasMore: () => boolean;
  isFav: (id: string) => boolean;

  // actions
  fetchFirstPage: () => Promise<void>;
  loadMore: () => Promise<void>;
  setLocation: (value: string) => void;
  setForm: (value: Filters["form"]) => void;
  toggleEquipment: (key: keyof Filters["equipment"]) => void;
  resetFilters: () => void;

  toggleFavorite: (id: string) => void;
};

const DEFAULT_FILTERS: Filters = {
  location: "",
  form: "",
  equipment: {
    AC: false,
    kitchen: false,
    bathroom: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  return "Unknown error";
}

function buildParams(filters: Filters, page: number, limit: number): GetCampersParams {
  const params: GetCampersParams = { page, limit };

  const location = filters.location.trim();
  if (location) params.location = location;

  if (filters.form) params.form = filters.form;

  (Object.keys(filters.equipment) as Array<keyof Filters["equipment"]>).forEach((k) => {
    if (filters.equipment[k]) params[k] = true;
  });

  return params;
}

export const useCampersStore = create<CampersState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      page: 1,
      limit: 4,

      isLoading: false,
      error: null,

      filters: DEFAULT_FILTERS,
      favorites: {},

      hasMore: () => {
        const { items, total } = get();
        return items.length < total;
      },

      isFav: (id) => !!get().favorites[id],

      fetchFirstPage: async () => {
        const { filters, limit } = get();
        set({ isLoading: true, error: null });

        try {
          const data = await getCampers(buildParams(filters, 1, limit));
          set({ items: data.items ?? [], total: data.total ?? 0, page: 1 });
        } catch (e: unknown) {
  set({ error: getErrorMessage(e) || "Failed to load campers" });
} finally {
          set({ isLoading: false });
        }
      },

      loadMore: async () => {
        const { filters, page, limit, items, isLoading } = get();
        if (isLoading) return;

        set({ isLoading: true, error: null });
        try {
          const nextPage = page + 1;
          const data = await getCampers(buildParams(filters, nextPage, limit));
          set({
            items: [...items, ...(data.items ?? [])],
            total: data.total ?? get().total,
            page: nextPage,
          });
        } catch (e: unknown) {
  set({ error: getErrorMessage(e) || "Failed to load more campers" });
} finally {
          set({ isLoading: false });
        }
      },

      setLocation: (value) =>
        set((s) => ({
          filters: { ...s.filters, location: value },
        })),

      setForm: (value) =>
        set((s) => ({
          filters: { ...s.filters, form: value },
        })),

      toggleEquipment: (key) =>
        set((s) => ({
          filters: {
            ...s.filters,
            equipment: { ...s.filters.equipment, [key]: !s.filters.equipment[key] },
          },
        })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      toggleFavorite: (id) =>
        set((s) => {
          const next = { ...s.favorites };
          if (next[id]) delete next[id];
          else next[id] = true;
          return { favorites: next };
        }),
    }),
    {
      name: "traveltrucks-store",
      partialize: (state) => ({
        favorites: state.favorites,
        filters: state.filters,
      }),
    }
  )
);
