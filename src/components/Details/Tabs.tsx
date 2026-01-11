"use client";

import { useState } from "react";
import styles from "./Tabs.module.css";

type Tab = { key: string; title: string; content: React.ReactNode };

export default function Tabs({ tabs, defaultKey }: { tabs: Tab[]; defaultKey: string }) {
  const [active, setActive] = useState(defaultKey);

  const current = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`${styles.tab} ${t.key === active ? styles.tabActive : ""}`}
            onClick={() => setActive(t.key)}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className={styles.body}>{current.content}</div>
    </div>
  );
}
