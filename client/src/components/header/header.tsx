import { memo, useState } from "react";
import { Button } from "../button/button.tsx";
import styles from "./header.module.css";
import { AddInsight } from "../add-insight/add-insight.tsx";
import type { Insight } from "../../schemas/insight.ts";

export const HEADER_TEXT = "Suit Tracker Insights";

type HeaderProps = {
  onAddSuccess: (insight: Insight) => void;
};

export const Header = memo(({ onAddSuccess }: HeaderProps) => {
  const [addInsightOpen, setAddInsightOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <span className={styles.logo}>{HEADER_TEXT}</span>
          <Button
            data-testid="open-add-insight-modal-button"
            label="Add insight"
            theme="secondary"
            onClick={() => setAddInsightOpen(true)}
          />
        </div>
      </header>
      <AddInsight
        open={addInsightOpen}
        onClose={() => setAddInsightOpen(false)}
        onAddSuccess={onAddSuccess}
      />
    </>
  );
});
