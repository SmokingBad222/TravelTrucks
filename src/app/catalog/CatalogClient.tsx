"use client";

import { useEffect } from "react";
import Filters from "@/components/Filters/Filters";
import CamperCard from "@/components/CamperCard/CamperCard";
import Loader from "@/components/Loader/Loader";
import LoadMore from "@/components/Pagination/LoadMore";
import { useCampersStore } from "@/store/useCampersStore";
import styles from "./catalog.module.css";

export default function CatalogClient() {
  const items = useCampersStore((s) => s.items);
  const error = useCampersStore((s) => s.error);
  const isLoading = useCampersStore((s) => s.isLoading);
  const hasMore = useCampersStore((s) => s.hasMore());
  const fetchFirstPage = useCampersStore((s) => s.fetchFirstPage);

  useEffect(() => {
    // first load
    fetchFirstPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className={styles.wrap}>
      <aside className={styles.sidebar}>
        <Filters />
      </aside>

      <div className={styles.content}>
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.grid}>
          {items.map((c) => (
            <CamperCard key={c.id} camper={c} />
          ))}
        </div>

        {isLoading && <Loader />}

        {!isLoading && hasMore && <LoadMore />}

        {!isLoading && !hasMore && items.length > 0 && (
          <div className={styles.end}>You reached the end.</div>
        )}
      </div>
    </section>
  );
}
