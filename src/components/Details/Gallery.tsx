"use client";

import { useMemo, useState } from "react";
import styles from "./Gallery.module.css";
import { normalizeImages } from "@/utils/normalizeImages";

export default function Gallery({ images }: { images: unknown }) {
  const safe = useMemo(() => normalizeImages(images), [images]);
  const [active, setActive] = useState(0);

  if (safe.length === 0) {
    return null; 
  }

  return (
    <div>
      <img className={styles.main} src={safe[active]} alt="Camper photo" />

      <div className={styles.row}>
        {safe.slice(0, 4).map((src, idx) => (
          <button
            key={src + idx}
            type="button"
            className={`${styles.thumbBtn} ${idx === active ? styles.active : ""}`}
            onClick={() => setActive(idx)}
            aria-label={`Open photo ${idx + 1}`}
          >
            <img className={styles.thumb} src={src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
