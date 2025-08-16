import React, { useState } from "react";
import { BRANDS } from "../../lib/consts.ts";
import { Button } from "../button/button.tsx";
import { Modal, type ModalProps } from "../modal/modal.tsx";
import styles from "./add-insight.module.css";
import type { Insight } from "../../schemas/insight.ts";

type AddInsightProps = ModalProps & {
  onAddSuccess: (insight: Insight) => void;
};

const formInitialValue = {
  brandId: BRANDS[0].id,
  text: "",
};

export const AddInsight = (props: AddInsightProps) => {
  const [formValues, setFormValues] = useState(formInitialValue);

  const addInsight = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });

      if (response.ok) {
        setFormValues(formInitialValue);
        const data = await response.json()
        props.onAddSuccess(data);
      } else {
        console.error("Failed to add insight");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      props.onClose();
    }
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Modal {...props}>
      <h1 className={styles.heading}>Add a new insight</h1>
      <form className={styles.form} onSubmit={addInsight}>
        <label className={styles.field}>
          <select
            className={styles["field-input"]}
            name="brandId"
            onChange={handleInputChange}
            value={formValues.brandId}
          >
            {BRANDS.map(({ id, name }) => (
              <option key={id} value={id}>{name}</option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          Insight
          <textarea
            name="text"
            className={styles["field-input"]}
            rows={5}
            placeholder="Something insightful..."
            onChange={handleInputChange}
            value={formValues.text}
          />
        </label>
        <Button data-testid="add-insight-button" className={styles.submit} type="submit" label="Add insight" />
      </form>
    </Modal>
  );
};
