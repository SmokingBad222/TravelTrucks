import type { Camper } from "@/types/camper";
import styles from "./Features.module.css";

function yes(v: unknown) {
  return v === true;
}

export default function Features({ camper }: { camper: Camper }) {
  const features: Array<[string, boolean]> = [
    ["Automatic", camper.transmission?.toLowerCase?.() === "automatic"],
    ["AC", yes(camper.AC)],
    ["Bathroom", yes(camper.bathroom)],
    ["Kitchen", yes(camper.kitchen)],
    ["TV", yes(camper.TV)],
    ["Radio", yes(camper.radio)],
    ["Refrigerator", yes(camper.refrigerator)],
    ["Microwave", yes(camper.microwave)],
    ["Gas", yes(camper.gas)],
    ["Water", yes(camper.water)],
  ];

  const details: Array<[string, string | undefined]> = [
    ["Form", camper.form],
    ["Length", camper.length],
    ["Width", camper.width],
    ["Height", camper.height],
    ["Tank", camper.tank],
    ["Consumption", camper.consumption],
  ];

  return (
    <div className={styles.wrap}>
      <div className={styles.pills}>
        {features
          .filter(([, v]) => v)
          .map(([title]) => (
            <span key={title} className={styles.pill}>
              {title}
            </span>
          ))}
      </div>

      <div className={styles.sectionTitle}>Vehicle details</div>

      <div className={styles.table}>
        {details
          .filter(([, v]) => !!v)
          .map(([k, v]) => (
            <div key={k} className={styles.row}>
              <div className={styles.k}>{k}</div>
              <div className={styles.v}>{v}</div>
            </div>
          ))}
      </div>
    </div>
  );
}
