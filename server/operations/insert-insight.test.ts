import { describe, it } from "jsr:@std/testing/bdd";
import { expect } from "jsr:@std/expect";
import { withDB } from "../testing.ts";
import type * as insightsTable from "$tables/insights.ts";
import insertInsight from "./insert-insight.ts";

describe("insert insight into the database", () => {
  withDB((fixture) => {
    it("should insert the insight and return it", () => {
      let results: insightsTable.Row[];

      results = fixture.insights.selectAll();
      expect(results.length).toBe(0);

      const insert = {
        brand: 1,
        createdAt: "2025-08-16T05:18:29.957Z",
        text: "This is an insight",
      };

      const insight = insertInsight({ ...fixture, insert });

      results = fixture.insights.selectAll();
      expect(results.length).toBe(1);
      expect(insight).toEqual({
        ...insert,
        id: 1,
      });
    });
  });
});
