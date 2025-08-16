import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { App } from "./app.tsx";

describe("App", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    cleanup();
  });

  it("can add an insight", async () => {
    globalThis.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: () => {
          return []
        }
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () => {
          return {
            id: 1,
            brandId: 2,
            text: "A new insight",
            date: new Date()
          }
        }
      });

    const { getByText, getByRole, getByTestId, queryByText } = render(<App />);

    await vi.waitFor(() => {
      expect(queryByText("We have no insight!")).not.toBeNull();
    });

    const addInsightButtonInHeader = getByTestId("open-add-insight-modal-button");
    fireEvent.click(addInsightButtonInHeader);
    expect(getByText("Add a new insight")).not.toBeNull();

    const selectElement = getByRole("combobox");
    const textareaElement = getByRole("textbox");
    const submitButton = getByTestId("add-insight-button");

    fireEvent.change(selectElement, { target: { value: 2 } });
    fireEvent.change(textareaElement, { target: { value: "A new insight" } });
    fireEvent.click(submitButton);

    await vi.waitFor(() => {
      expect(queryByText("Add a new insight")).toBeNull();
      expect(queryByText("A new insight")).not.toBeNull();
    });
  });

  it("can add delete an insight", async () => {
    globalThis.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: () => {
          return [
            {
              id: 1,
              brandId: 2,
              text: "An existing insight",
              date: new Date()
            }
          ]
        }
      })
      .mockResolvedValueOnce({
        ok: true
      });

    const { getByTestId, queryByText } = render(<App />);

    await vi.waitFor(() => {
      expect(queryByText("An existing insight")).not.toBeNull();
    });

    const trashBtn = getByTestId("trash-button-1");
    fireEvent.click(trashBtn);

    await vi.waitFor(() => {
      expect(queryByText("An existing insight")).toBeNull();
      expect(queryByText("We have no insight!")).not.toBeNull();
    });
  });
});
