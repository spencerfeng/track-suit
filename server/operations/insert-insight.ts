import type { Insight } from "$models/insight.ts";
import type { HasDBClient } from "../shared.ts";
import type * as insightsTable from "$tables/insights.ts";

type Input = HasDBClient & {
  insert: insightsTable.Insert;
};

export default (input: Input): Insight => {
  console.log(`Insert an insight for ${JSON.stringify(input.insert)}`);

  const { brand, createdAt, text } = input.insert;

  const result: Insight[] = input.db
    .sql`INSERT INTO insights (brand, createdAt, text) VALUES (${brand}, ${createdAt}, ${text}) RETURNING *`;

  return result[0];
};
