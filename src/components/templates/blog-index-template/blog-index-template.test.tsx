import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { categories, demoTopics } from "@/data/demo-content";
import { BlogIndexTemplate } from "./blog-index-template";

describe("BlogIndexTemplate", () => {
  it("propose un lien de connexion vers la page de connexion", () => {
    render(<BlogIndexTemplate categories={categories} topics={demoTopics} />);

    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute("href", "/login");
  });
});
