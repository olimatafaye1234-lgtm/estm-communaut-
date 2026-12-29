import Link from "next/link";
import styles from "./not-found.module.css";
import { SiteHeader } from "@/components/organisms/site-header/site-header";

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main className={styles.page}>
      <h1>Sujet introuvable</h1>
      <p>Ce sujet n’existe pas ou n’est plus disponible.</p>
      <p><Link href="/">Revenir aux sujets</Link></p>
    </main>
    </>
  );
}
