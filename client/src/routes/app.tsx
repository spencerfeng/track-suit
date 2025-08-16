import { useCallback, useEffect, useState } from "react";
import { Header } from "../components/header/header.tsx";
import { Insights } from "../components/insights/insights.tsx";
import styles from "./app.module.css";
import type { Insight } from "../schemas/insight.ts";

export const App = () => {
  const [insights, setInsights] = useState<Insight[]>([]);

  const fetchInsights = useCallback(async () => {
    try {
      const response = await fetch("/api/insights");
      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error("Error fetching insights: ", error);
    }
  }, []);

  useEffect(() => {
    fetchInsights().catch((error) => {
      console.error("Something is wrong with error: ", error);
    });
  }, [fetchInsights]);

  return (
    <main className={styles.main}>
      <Header onAddSuccess={fetchInsights} />
      <Insights
        className={styles.insights}
        insights={insights}
        onDeleteSuccess={fetchInsights}
      />
    </main>
  );
};
