import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { AddInsight } from "./add-insight.tsx";

describe("AddInsight", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    cleanup();
  });

  it("should call onAddSuccess and onClose if it adds an insight successfully", async () => {
    const onAddSuccess = vi.fn();
    const onClose = vi.fn();
    const addedInsight = {
        id: 2,
        brandId: 1,
        text: "A new insight",
        date: new Date()
      }

    globalThis.fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(addedInsight)
    });

    const { queryByText, getByRole } = render(<AddInsight open onClose={onClose} onAddSuccess={onAddSuccess} />);

    const brandSelectElement = getByRole("combobox");
    const textareaElement = getByRole("textbox");
    const buttonElement = getByRole("button");

    fireEvent.change(brandSelectElement, { target: { value: 2 } });
    fireEvent.change(textareaElement, { target: { value: "A new insight" } });
    fireEvent.click(buttonElement);

    await vi.waitFor(() => {
      expect(onAddSuccess).toHaveBeenCalledTimes(1);
      expect(onAddSuccess).toHaveBeenCalledWith(addedInsight);
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(queryByText("A new insight")).toBeNull();
      expect(getByRole("option", { name: "Brand 1" }).selected).toBeTruthy();
    });
  });

  it("should not call onAddSuccess but still call onClose if fetch response is not ok", async () => {
    const onAddSuccess = vi.fn();
    const onClose = vi.fn();

    globalThis.fetch.mockResolvedValue({
      ok: false
    });

    const { queryByText, getByRole } = render(<AddInsight open onClose={onClose} onAddSuccess={onAddSuccess} />);

    const brandSelectElement = getByRole("combobox");
    const textareaElement = getByRole("textbox");
    const buttonElement = getByRole("button");

    fireEvent.change(brandSelectElement, { target: { value: 2 } });
    fireEvent.change(textareaElement, { target: { value: "A new insight" } });
    fireEvent.click(buttonElement);

    await vi.waitFor(() => {
      expect(onAddSuccess).not.toHaveBeenCalled();
       expect(onClose).toHaveBeenCalledTimes(1);
      expect(queryByText("A new insight")).not.toBeNull();
      expect(getByRole("option", { name: "Brand 2" }).selected).toBeTruthy();
    });
  });
  
  it("should not call onAddSuccess but still call onClose if fetch throws an error", async () => {
    const onAddSuccess = vi.fn();
    const onClose = vi.fn();

    globalThis.fetch.mockRejectedValue(new Error("Network error: failed to fetch"))

    const { queryByText, getByRole } = render(<AddInsight open onClose={onClose} onAddSuccess={onAddSuccess} />);

    const brandSelectElement = getByRole("combobox");
    const textareaElement = getByRole("textbox");
    const buttonElement = getByRole("button");

    fireEvent.change(brandSelectElement, { target: { value: 2 } });
    fireEvent.change(textareaElement, { target: { value: "A new insight" } });
    fireEvent.click(buttonElement);

    await vi.waitFor(() => {
      expect(onAddSuccess).not.toHaveBeenCalled();
       expect(onClose).toHaveBeenCalledTimes(1);
      expect(queryByText("A new insight")).not.toBeNull();
      expect(getByRole("option", { name: "Brand 2" }).selected).toBeTruthy();
    });
  });
});
