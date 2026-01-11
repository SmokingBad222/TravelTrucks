"use client";

import Link from "next/link";
import { useCampersStore } from "@/store/useCampersStore";
import type { Camper } from "@/types/camper";
import styles from "./CamperCard.module.css";
import { pickImageUrl } from "@/utils/normalizeImages";

export default function CamperCard({ camper }: { camper: Camper }) {
  const isFav = useCampersStore((s) => s.isFav(camper.id));
  const toggleFavorite = useCampersStore((s) => s.toggleFavorite);
  const cover = pickImageUrl(camper.gallery?.[0]);

  return (
    <article className={styles.card}>
      <img className={styles.image} src={cover} alt={camper.name} />

      <div className={styles.body}>
        <div className={styles.top}>
          <div className={styles.name}>{camper.name}</div>

          <div className={styles.right}>
            <div className={styles.price}>€{Number(camper.price).toFixed(2)}</div>

            <button
              type="button"
              className={`${styles.fav} ${isFav ? styles.favActive : ""}`}
              onClick={() => toggleFavorite(camper.id)}
              aria-label="Add to favorites"
              title="Favorite"
            >
              ♥
            </button>
          </div>
        </div>

        <div className={styles.meta}>
          <span className={styles.rating}>★ {camper.rating?.toFixed?.(1) ?? camper.rating}</span>
          <span className={styles.dot}>•</span>
          <span className={styles.loc}>{camper.location}</span>
        </div>

        <p className={styles.desc}>{camper.description}</p>

        <div className={styles.chips}>
          {camper.transmission && <span className={styles.chip}>{camper.transmission}</span>}
          {camper.engine && <span className={styles.chip}>{camper.engine}</span>}
          {camper.AC && <span className={styles.chip}>AC</span>}
          {camper.kitchen && <span className={styles.chip}>Kitchen</span>}
          {camper.bathroom && <span className={styles.chip}>Bathroom</span>}
        </div>

        <Link className={styles.more} href={`/catalog/${camper.id}`}>
          Show more
        </Link>
      </div>
    </article>
  );
}
