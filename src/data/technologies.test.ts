import { describe, expect, it } from "vitest";
import type { Catalog } from "../types/catalog";
import { layers } from "./layers";
import technologies from "./technologies.json";

const { categories } = technologies as Catalog;

describe("technology catalog", () => {
  it("has unique category ids, and unique technology ids within each", () => {
    const ids = categories.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const category of categories) {
      const techIds = category.technologies.map(({ id }) => id);
      expect(new Set(techIds).size, category.id).toBe(techIds.length);
    }
  });

  it("uses every layer and no unknown ones", () => {
    expect(new Set(categories.map(({ layer }) => layer))).toEqual(
      new Set(layers.map(({ id }) => id)),
    );
  });
});
