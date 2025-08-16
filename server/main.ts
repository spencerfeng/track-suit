// deno-lint-ignore-file no-explicit-any
import { Database } from "@db/sqlite";
import * as oak from "@oak/oak";
import * as path from "@std/path";
import { Port } from "../lib/utils/index.ts";
import listInsights from "./operations/list-insights.ts";
import lookupInsight from "./operations/lookup-insight.ts";
import insertInsight from "./operations/insert-insight.ts";
import deleteInsight from "./operations/delete-insight.ts";
import type { ApiInsight } from "$models/api-insight.ts";
import { toApiInsight, toBackendInsert } from "./dto/insight-mapper.ts";

console.log("Loading configuration");

const env = {
  port: Port.parse(Deno.env.get("SERVER_PORT")),
};

const dbFilePath = path.resolve("tmp", "db.sqlite3");

console.log(`Opening SQLite database at ${dbFilePath}`);

await Deno.mkdir(path.dirname(dbFilePath), { recursive: true });
const db = new Database(dbFilePath);

console.log("Initialising server");

const router = new oak.Router();

router.get("/_health", (ctx) => {
  ctx.response.body = "OK";
  ctx.response.status = 200;
});

router.get("/insights", (ctx) => {
  const result = listInsights({ db });
  ctx.response.body = result.map((r) => toApiInsight(r));
  ctx.response.status = 200;
});

router.get("/insights/:id", (ctx) => {
  const params = ctx.params as Record<string, any>;
  const result = lookupInsight({ db, id: params.id });

  if (!result) {
    ctx.response.status = 404;
  } else {
    ctx.response.body = toApiInsight(result);
    ctx.response.status = 200;
  }
});

router.post("/insights", async (ctx) => {
  const body = ctx.request.body;
  const data: Omit<ApiInsight, "id" | "date"> = await body.json();
  const insert = {
    ...toBackendInsert(data),
    createdAt: new Date().toISOString(),
  };
  const insight = insertInsight({ db, insert });
  ctx.response.body = toApiInsight(insight);
  ctx.response.status = 201;
});

router.delete("/insights/:id", (ctx) => {
  const params = ctx.params as Record<string, any>;
  deleteInsight({ db, id: params.id });
  ctx.response.status = 200;
});

const app = new oak.Application();

app.use(router.routes());
app.use(router.allowedMethods());

app.listen(env);
console.log(`Started server on port ${env.port}`);
