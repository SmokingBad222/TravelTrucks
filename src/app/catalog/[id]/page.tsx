import Link from "next/link";
import { getCamperById } from "@/services/api";
import DetailsClient from "./DetailsClient";
import styles from "./details.module.css";
import type { Camper } from "@/types/camper";

type Props = { params: Promise<{ id: string }> };

export default async function CamperDetailsPage({ params }: Props) {
  const { id } = await params;

  let camper: Camper | null = null;

  try {
    camper = await getCamperById(id);
  } catch {
    camper = null;
  }

  if (!camper) {
    return (
      <section className={styles.notFound}>
        <h1>Camper not found</h1>
        <p>Maybe this ID does not exist in API.</p>
        <Link className={styles.back} href="/catalog">
          Back to catalog
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <DetailsClient camper={camper} />
    </section>
  );
}
