"use client";

import { useCampersStore } from "@/store/useCampersStore";
import styles from "./Filters.module.css";

const FORM_OPTIONS = ["Van", "Fully Integrated", "Alcove"] as const;

export default function Filters() {
  const filters = useCampersStore((s) => s.filters);

  const setLocation = useCampersStore((s) => s.setLocation);
  const setForm = useCampersStore((s) => s.setForm);
  const toggleEquipment = useCampersStore((s) => s.toggleEquipment);

  const resetFilters = useCampersStore((s) => s.resetFilters);
  const fetchFirstPage = useCampersStore((s) => s.fetchFirstPage);

  return (
    <div className={styles.card}>
      <div className={styles.block}>
        <div className={styles.label}>Location</div>
        <input
          className={styles.input}
          placeholder="Kyiv, Ukraine"
          value={filters.location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className={styles.block}>
        <div className={styles.label}>Filters</div>

        <div className={styles.subLabel}>Vehicle equipment</div>
        <div className={styles.pills}>
          {(
            [
              ["AC", "AC"],
              ["kitchen", "Kitchen"],
              ["bathroom", "Bathroom"],
              ["TV", "TV"],
              ["radio", "Radio"],
              ["refrigerator", "Refrigerator"],
              ["microwave", "Microwave"],
              ["gas", "Gas"],
              ["water", "Water"],
            ] as const
          ).map(([key, title]) => (
            <button
              key={key}
              type="button"
              className={`${styles.pill} ${filters.equipment[key] ? styles.pillActive : ""}`}
              onClick={() => toggleEquipment(key)}
            >
              {title}
            </button>
          ))}
        </div>

        <div className={styles.subLabel}>Vehicle type</div>
        <div className={styles.types}>
          <button
            type="button"
            className={`${styles.typeBtn} ${filters.form === "" ? styles.typeActive : ""}`}
            onClick={() => setForm("")}
          >
            Any
          </button>

          {FORM_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`${styles.typeBtn} ${filters.form === opt ? styles.typeActive : ""}`}
              onClick={() => setForm(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primary}
          onClick={async () => {
            await fetchFirstPage();
          }}
        >
          Search
        </button>

        <button
          type="button"
          className={styles.secondary}
          onClick={async () => {
            resetFilters();
            await fetchFirstPage();
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
