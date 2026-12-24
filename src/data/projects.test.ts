import { describe, expect, it } from "vitest";
import { projectsData } from "./projects";

describe("projects", () => {
  it("has unique titles, which are used as React keys", () => {
    const titles = projectsData.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("gives every featured project a screenshot and a live link", () => {
    for (const project of projectsData.filter((p) => p.featured)) {
      expect(project.image, project.title).toBeTruthy();
      expect(project.links.website, project.title).toBeTruthy();
    }
  });

  it("gives every live project a website link", () => {
    for (const project of projectsData.filter((p) => p.status === "live")) {
      expect(project.links.website, project.title).toBeTruthy();
    }
  });
});
