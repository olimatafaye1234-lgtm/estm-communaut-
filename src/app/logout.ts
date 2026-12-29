"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
  const store = await cookies();
  const token = store.get("estm_session")?.value;
  const apiUrl = (process.env.ESTM_BLOG_API_URL ?? "https://api-blog-estm.artist-dev.com").replace(/\/$/, "");
  if (token) {
    try {
      await fetch(`${apiUrl}/api/v1/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
    } catch {
      // La session locale est supprimée même si le service distant est indisponible.
    }
  }
  store.delete("estm_session");
  redirect("/");
}
