import { describe, it } from "jsr:@std/testing/bdd";
import { expect } from "jsr:@std/expect";
import { withDB } from "../testing.ts";
import type * as insightsTable from "$tables/insights.ts";
import deleteInsight from "./delete-insight.ts";

describe("delete an insight from the database", () => {
  withDB((fixture) => {
    it("should only delete an item in the database and it matches the specified id", () => {
      let results: insightsTable.Row[];

      fixture.insights.insert([
        {
          brand: 1,
          createdAt: "2025-08-16T05:18:29.957Z",
          text: "This is an insight",
        },
      ]);

      results = fixture.insights.selectAll();
      expect(results.length).toBe(1);

      deleteInsight({ ...fixture, id: 0 });
      results = fixture.insights.selectAll();
      expect(results.length).toBe(1);

      deleteInsight({ ...fixture, id: 1 });
      results = fixture.insights.selectAll();
      expect(results.length).toBe(0);
    });
  });
});
