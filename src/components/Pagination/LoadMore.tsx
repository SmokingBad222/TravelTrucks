"use client";

import { useCampersStore } from "@/store/useCampersStore";
import styles from "./LoadMore.module.css";

export default function LoadMore() {
  const loadMore = useCampersStore((s) => s.loadMore);
  const isLoading = useCampersStore((s) => s.isLoading);

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.btn} disabled={isLoading} onClick={() => loadMore()}>
        Load more
      </button>
    </div>
  );
}
