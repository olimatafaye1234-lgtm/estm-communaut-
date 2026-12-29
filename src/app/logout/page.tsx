import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { logoutAction } from "@/app/logout";
import { SiteHeader } from "@/components/organisms/site-header/site-header";
import styles from "./logout.module.css";

export const metadata = {
  title: "Déconnexion | Blog officiel de l'ESTM",
};

async function LogoutContent() {
  const session = (await cookies()).get("estm_session");

  if (!session) redirect("/login");

  return (
    <section className={styles.card} aria-labelledby="logout-title">
      <div className={styles.icon} aria-hidden="true">↗</div>
      <span className={styles.eyebrow}>ESPACE MEMBRE ESTM</span>
      <h1 id="logout-title">Se déconnecter ?</h1>
      <p>
        Vous êtes sur le point de fermer votre session. Vous pourrez consulter
        les articles publics à tout moment et vous reconnecter quand vous le
        souhaitez.
      </p>
      <form action={logoutAction} className={styles.actions}>
        <button type="submit" className={styles.confirm}>
          Oui, me déconnecter
        </button>
        <Link href="/" className={styles.cancel}>
          Annuler et retourner au blog
        </Link>
      </form>
    </section>
  );
}

export default function LogoutPage() {
  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <Suspense fallback={<p>Chargement...</p>}>
          <LogoutContent />
        </Suspense>
      </main>
    </>
  );
}