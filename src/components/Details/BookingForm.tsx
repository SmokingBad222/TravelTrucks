"use client";

import { useState } from "react";
import Toast from "./Toast";
import styles from "./BookingForm.module.css";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export default function BookingForm({ camperName }: { camperName: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");

  const [toast, setToast] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2) return setToast("Please enter your name (min 2 chars).");
    if (!isEmail(email)) return setToast("Please enter a valid email.");
    if (!date) return setToast("Please select booking date.");
    setToast(`Booked successfully: ${camperName}`);
    setName("");
    setEmail("");
    setDate("");
    setComment("");
  };

  return (
    <div className={styles.card}>
      <div className={styles.title}>Book your campervan now</div>
      <div className={styles.subtitle}>Stay connected! We are always ready to help you.</div>

      <form className={styles.form} onSubmit={onSubmit}>
        <input
          className={styles.input}
          placeholder="Name*"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="Email*"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className={styles.input}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Booking date"
        />
        <textarea
          className={styles.textarea}
          placeholder="Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button className={styles.btn} type="submit">
          Send
        </button>
      </form>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
