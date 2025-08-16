import type { HasDBClient } from "../shared.ts";
import lookupInsight from "./lookup-insight.ts";

type Input = HasDBClient & {
  id: number;
};

export default (input: Input) => {
  console.log(`Delete insight for id=${input.id}`);

  const { db, id } = input;

  const insight = lookupInsight({ db, id });

  if (!insight) {
    console.log(
      "This insight does not exist, so there is no need to delete it again.",
    );
    return;
  }

  db.sql`DELETE from insights WHERE id=${id}`;
};
