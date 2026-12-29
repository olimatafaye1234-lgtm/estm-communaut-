"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/login/actions";
import type { LoginActionState } from "@/domain/auth";
import styles from "./login-form.module.css";

const initialState: LoginActionState = { error: null };

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className={styles.form} aria-busy={isPending}>
      <div className={styles.field}>
        <label htmlFor="email">Adresse e-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      {state.error ? (
        <p role="alert" className={styles.error}>{state.error}</p>
      ) : null}
      <button type="submit" disabled={isPending} className={styles.submit}>
        {isPending ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
