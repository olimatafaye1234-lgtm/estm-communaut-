import { afterEach, describe, expect, it, vi } from "vitest";
import { loginAction } from "./actions";

const mocks = vi.hoisted(() => ({
  cookieSet: vi.fn(),
  cookies: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("next/headers", () => ({ cookies: mocks.cookies }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));

describe("loginAction", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("crée la session et redirige vers le site", async () => {
    mocks.cookies.mockResolvedValue({ set: mocks.cookieSet });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ access_token: "session-test", expires_in: 3600 }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      ),
    );

    const formData = new FormData();
    formData.set("email", "admin@example.com");
    formData.set("password", "mot-de-passe-test");

    await loginAction({ error: null }, formData);

    expect(mocks.cookieSet).toHaveBeenCalledWith(
      "estm_session",
      "session-test",
      expect.objectContaining({
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 3600,
      }),
    );
    expect(mocks.redirect).toHaveBeenCalledWith("/");
  });

  it("affiche une erreur sans créer de session pour des identifiants refusés", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("{}", { status: 401 })),
    );

    const formData = new FormData();
    formData.set("email", "admin@example.com");
    formData.set("password", "incorrect");

    const state = await loginAction({ error: null }, formData);

    expect(state.error).toMatch(/incorrect/i);
    expect(mocks.cookies).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();
  });
});
