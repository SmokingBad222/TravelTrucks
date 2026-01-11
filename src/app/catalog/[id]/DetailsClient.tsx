"use client";

import type { Camper } from "@/types/camper";
import Gallery from "@/components/Details/Gallery";
import Tabs from "@/components/Details/Tabs";
import Features from "@/components/Details/Features";
import Reviews from "@/components/Details/Reviews";
import BookingForm from "@/components/Details/BookingForm";
import styles from "./details.module.css";

export default function DetailsClient({ camper }: { camper: Camper }) {
  return (
    <>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>{camper.name}</h1>
          <div className={styles.meta}>
            <span>★ {camper.rating?.toFixed?.(1) ?? camper.rating}</span>
            <span className={styles.dot}>•</span>
            <span>{camper.location}</span>
          </div>
        </div>

        <div className={styles.price}>€{Number(camper.price).toFixed(2)}</div>
      </div>

      <Gallery images={camper.gallery ?? []} />

      <p className={styles.desc}>{camper.description}</p>

      <div className={styles.main}>
        <div className={styles.left}>
          <Tabs
            tabs={[
              { key: "features", title: "Features", content: <Features camper={camper} /> },
              { key: "reviews", title: "Reviews", content: <Reviews camper={camper} /> },
            ]}
            defaultKey="features"
          />
        </div>

        <div className={styles.right}>
          <BookingForm camperName={camper.name} />
        </div>
      </div>
    </>
  );
}
