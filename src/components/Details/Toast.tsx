"use client";

import { useEffect } from "react";
import styles from "./Toast.module.css";

export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2600);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <div className={styles.msg}>{message}</div>
      <button className={styles.close} type="button" onClick={onClose} aria-label="Close">
        ✕
      </button>
    </div>
  );
}
