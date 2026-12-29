import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import styles from "./site-header.module.css";

async function SiteHeaderContent() {
  const session = (await cookies()).get("estm_session");
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="ESTM Blog, accueil">
          <span className={styles.mark}>E</span>
          <span className={styles.brandText}>ESTM <small>COMMUNAUTÉ</small></span>
        </Link>
        <nav className={styles.nav} aria-label="Navigation principale">
          <Link href="/" className={styles.navLink}>Accueil</Link>
          <Link href="/#contenu" className={styles.navLink}>Articles</Link>
          {session ? (
            <Link href="/logout" className={styles.accountLink}>Déconnexion</Link>
          ) : (
            <Link href="/login" className={styles.accountLink}>Connexion</Link>
          )}
        </nav>
      </div>
    </header>
  );
}


function SiteHeaderFallback() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="ESTM Blog, accueil">
          <span className={styles.mark}>E</span>
          <span className={styles.brandText}>ESTM <small>COMMUNAUTÉ</small></span>
        </Link>
        <nav className={styles.nav} aria-label="Navigation principale">
          <Link href="/" className={styles.navLink}>Accueil</Link>
          <Link href="/#contenu" className={styles.navLink}>Articles</Link>
          <span className={styles.accountLink} role="status" aria-label="Chargement du compte">
            …
          </span>
        </nav>
      </div>
    </header>
  );
}

export function SiteHeader() {
  return (
    <Suspense fallback={<SiteHeaderFallback />}>
      <SiteHeaderContent />
    </Suspense>
  );
}
