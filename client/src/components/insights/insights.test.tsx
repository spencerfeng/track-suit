import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { Insights } from "./insights.tsx";

const TEST_INSIGHTS = [
  {
    id: 1,
    brandId: 1,
    date: new Date(),
    text: "Test insight",
  },
  { id: 2, brandId: 2, date: new Date(), text: "Another test insight" },
];

describe("insights", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    cleanup();
  });

  it("renders", () => {
    const { getByText } = render(<Insights insights={TEST_INSIGHTS} onDeleteSuccess={vi.fn()}/>);
    expect(getByText(TEST_INSIGHTS[0].text)).toBeTruthy();
  });

  it("calls fetch and onDeleteSuccess when deleting", async () => {
    const onDeleteSuccess = vi.fn()

    globalThis.fetch.mockResolvedValue({
      ok: true
    })

    const { getByTestId } = render(<Insights insights={TEST_INSIGHTS} onDeleteSuccess={onDeleteSuccess} />)

    const trashBtn = getByTestId("trash-button-1")
    fireEvent.click(trashBtn)

    await vi.waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledTimes(1)
      expect(globalThis.fetch).toHaveBeenCalledWith("/api/insights/1", { method: "DELETE" })
      expect(onDeleteSuccess).toHaveBeenCalledTimes(1)
      expect(onDeleteSuccess).toHaveBeenCalledWith(1)
    })
  });

  it("should call fetch but not call onDeleteSuccess when fetch is not ok", async () => {
    const onDeleteSuccess = vi.fn()

    globalThis.fetch.mockResolvedValue({
      ok: false
    })

    const { getByTestId } = render(<Insights insights={TEST_INSIGHTS} onDeleteSuccess={onDeleteSuccess} />)

    const trashBtn = getByTestId("trash-button-1")
    fireEvent.click(trashBtn)

    await vi.waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledTimes(1)
      expect(globalThis.fetch).toHaveBeenCalledWith("/api/insights/1", { method: "DELETE" })
      expect(onDeleteSuccess).not.toHaveBeenCalled()
    })
  });
  
  it("should call fetch but not call onDeleteSuccess when fetch throws an error", async () => {
    const onDeleteSuccess = vi.fn()

    globalThis.fetch.mockRejectedValue(new Error("Network error: failed to fetch"))

    const { getByTestId } = render(<Insights insights={TEST_INSIGHTS} onDeleteSuccess={onDeleteSuccess} />)

    const trashBtn = getByTestId("trash-button-1")
    fireEvent.click(trashBtn)

    await vi.waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledTimes(1)
      expect(globalThis.fetch).toHaveBeenCalledWith("/api/insights/1", { method: "DELETE" })
      expect(onDeleteSuccess).not.toHaveBeenCalled()
    })
  });
});
