import { describe, expect, it } from "vitest";
import { categories, demoAuthor, demoComments, demoTopics } from "./demo-content";
import { MEDIA_CONSTRAINTS } from "@/domain/blog";

describe("contrat de demonstration", () => {
  it("expose les huit categories fixes avec des slugs et couleurs uniques", () => {
    expect(categories).toHaveLength(8);
    expect(new Set(categories.map((category) => category.slug)).size).toBe(8);
    expect(new Set(categories.map((category) => category.color)).size).toBe(8);
  });

  it("attribue quatre sujets fictifs a Arona", () => {
    expect(demoAuthor.displayName).toBe("Arona");
    expect(demoTopics).toHaveLength(4);
    expect(demoTopics.every((topic) => topic.author.id === demoAuthor.id)).toBe(true);
  });

  it("rend les commentaires de démonstration consultables publiquement par sujet", () => {
    expect(demoComments.filter((comment) => comment.topicId === "topic-1")).toHaveLength(2);
    expect(demoComments.every((comment) => comment.body.trim().length > 0)).toBe(true);
  });

  it("distingue la source video de l'extrait publie", () => {
    expect(MEDIA_CONSTRAINTS.maximumSourceVideoDurationSeconds).toBe(60);
    expect(MEDIA_CONSTRAINTS.maximumPublishedClipDurationSeconds).toBe(30);
  });
});
