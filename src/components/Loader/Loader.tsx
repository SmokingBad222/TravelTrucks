import styles from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={styles.wrap} aria-label="Loading">
      <div className={styles.spinner} />
      <div className={styles.text}>Loading…</div>
    </div>
  );
}
