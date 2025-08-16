import { z } from "zod";

export const ApiInsight = z.object({
  id: z.number().int().min(0),
  brandId: z.number().int().min(0),
  date: z.date(),
  text: z.string(),
});

export type ApiInsight = z.infer<typeof ApiInsight>;
