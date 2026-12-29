"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { LoginActionState } from "@/domain/auth";

const SESSION_COOKIE = "estm_session";
const DEFAULT_API_URL = "https://api-blog-estm.artist-dev.com";

type TokenRead = {
  access_token: string;
  expires_in: number;
};

function isTokenRead(value: unknown): value is TokenRead {
  if (!value || typeof value !== "object") return false;

  const token = value as Partial<TokenRead>;
  return (
    typeof token.access_token === "string" &&
    token.access_token.length > 0 &&
    typeof token.expires_in === "number" &&
    token.expires_in > 0
  );
}

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    email.trim().length === 0 ||
    typeof password !== "string" ||
    password.length === 0
  ) {
    return { error: "Renseignez votre adresse e-mail et votre mot de passe." };
  }

  const apiUrl = (process.env.ESTM_BLOG_API_URL ?? DEFAULT_API_URL).replace(/\/$/, "");

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
      cache: "no-store",
    });
  } catch (error) {
    if (error instanceof TypeError) {
      return { error: "Impossible de joindre le service de connexion." };
    }
    throw error;
  }

  if (!response.ok) {
    if (response.status === 401) {
      return { error: "Adresse e-mail ou mot de passe incorrect." };
    }
    if (response.status === 422) {
      return { error: "Vérifiez le format de votre adresse e-mail." };
    }
    if (response.status === 429) {
      return { error: "Trop de tentatives. Réessayez dans quelques instants." };
    }
    return { error: "Le service de connexion est momentanément indisponible." };
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { error: "Le service de connexion a renvoyé une réponse invalide." };
    }
    throw error;
  }

  if (!isTokenRead(payload)) {
    return { error: "Le service de connexion a renvoyé une réponse invalide." };
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, payload.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: payload.expires_in,
  });

  redirect("/");
}
