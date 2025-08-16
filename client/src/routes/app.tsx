import { useCallback, useEffect, useState } from "react";
import { Header } from "../components/header/header.tsx";
import { Insights } from "../components/insights/insights.tsx";
import styles from "./app.module.css";
import type { Insight } from "../schemas/insight.ts";

export const App = () => {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch("/api/insights");
        const data = await response.json();
        setInsights(data);
      } catch (error) {
        console.error("Error fetching insights: ", error);
      }
    };

    fetchInsights().catch((error) => {
      console.error("Something is wrong with error: ", error);
    });
  }, []);

  const handleAddSuccess = useCallback((insight: Insight) => {
    setInsights(prev => {
      return [
        ...prev,
        insight
      ];
    });
  }, []);

  const handleDeleteSuccess = (id: number) => {
    setInsights(prev => {
      return prev.filter(item => item.id !== id);
    });
  }

  return (
    <main className={styles.main}>
      <Header onAddSuccess={handleAddSuccess} />
      <Insights
        className={styles.insights}
        insights={insights}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </main>
  );
};
