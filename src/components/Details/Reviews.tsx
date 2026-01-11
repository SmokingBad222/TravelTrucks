import type { Camper } from "@/types/camper";
import styles from "./Reviews.module.css";

function Stars({ value }: { value: number }) {
  const v = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span className={styles.stars} aria-label={`Rating ${v} of 5`}>
      {"★".repeat(v)}
      <span className={styles.dim}>{"★".repeat(5 - v)}</span>
    </span>
  );
}

export default function Reviews({ camper }: { camper: Camper }) {
  const reviews = camper.reviews ?? [];

  if (!reviews.length) {
    return <div className={styles.empty}>No reviews yet.</div>;
  }

  return (
    <div className={styles.list}>
      {reviews.map((r, idx) => (
        <div key={r.reviewer_name + idx} className={styles.item}>
          <div className={styles.avatar}>{r.reviewer_name?.[0]?.toUpperCase?.() ?? "A"}</div>
          <div className={styles.body}>
            <div className={styles.top}>
              <div className={styles.name}>{r.reviewer_name}</div>
              <Stars value={r.reviewer_rating} />
            </div>
            <p className={styles.comment}>{r.comment}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
