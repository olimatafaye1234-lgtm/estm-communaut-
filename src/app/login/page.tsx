import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/organisms/login-form/login-form";
import { SiteHeader } from "@/components/organisms/site-header/site-header";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "Connexion | Blog officiel de l'ESTM",
};

export default function LoginPage() {
  return (
    <>
    <SiteHeader />
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="login-title">
        <Link href="/" className={styles.backLink}>← Retour au blog</Link>
        <h1 id="login-title">Connexion</h1>
        <p>Connectez-vous avec le compte ESTM associé à votre adresse e-mail.</p>
        <LoginForm />
      </section>
    </main>
    </>
  );
}
