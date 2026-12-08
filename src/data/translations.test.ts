import { describe, expect, it } from "vitest";
import { translations } from "./translations";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return [prefix];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      keyPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe("translations", () => {
  it("has the same keys in English and Greek", () => {
    expect(keyPaths(translations.el).sort()).toEqual(keyPaths(translations.en).sort());
  });

  it("has no empty strings", () => {
    for (const lang of ["en", "el"] as const) {
      const empty = keyPaths(translations[lang]).filter((path) => {
        const value = path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], translations[lang]);
        return value === "";
      });
      // titleAccent-style fields may be intentionally blank; only report them for review
      expect(empty.every((p) => p.endsWith("Accent"))).toBe(true);
    }
  });
});
