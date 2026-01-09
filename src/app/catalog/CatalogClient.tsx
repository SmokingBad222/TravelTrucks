"use client";

import { useEffect } from "react";
import { initFavoritesOnce, useCampersStore } from "@/store/useCampersStore";

export default function CatalogClient() {
  const campers = useCampersStore((s) => s.campers);
  const isLoading = useCampersStore((s) => s.isLoading);
  const error = useCampersStore((s) => s.error);
  const hasMore = useCampersStore((s) => s.hasMore);
  const fetchCampers = useCampersStore((s) => s.fetchCampers);

  useEffect(() => {
    initFavoritesOnce();
    // перше завантаження
    fetchCampers({ reset: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>Catalog</h1>

      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      <p>Loaded: {campers.length}</p>

      <ul>
        {campers.map((c) => (
          <li key={c.id}>
            {c.name} — {Number(c.price).toFixed(2)}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => fetchCampers()}
        disabled={isLoading || !hasMore}
        style={{ cursor: "pointer", marginTop: 12 }}
      >
        {isLoading ? "Loading..." : hasMore ? "Load More" : "No more"}
      </button>
    </main>
  );
}
