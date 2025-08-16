import type { Insight } from "$models/insight.ts";
import type { ApiInsight } from "$models/api-insight.ts";

export const toApiInsight = (apiData: Insight) => {
  return {
    id: apiData.id,
    brandId: apiData.brand,
    date: apiData.createdAt,
    text: apiData.text,
  };
};

export const toBackendInsert = (
  uiData: Omit<ApiInsight, "id" | "date">,
) => {
  return {
    brand: uiData.brandId,
    text: uiData.text,
  };
};
