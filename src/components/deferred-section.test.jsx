import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import createDeferredSection from "./deferred-section";

describe("DeferredSection", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("loads its component when it approaches the viewport", async () => {
    let intersect;
    class MockIntersectionObserver {
      constructor(callback) {
        intersect = callback;
      }

      observe() {}

      disconnect() {}
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    const load = vi.fn(async () => ({
      default: function DeferredContent() {
        return <p>Deferred content</p>;
      },
    }));

    const DeferredSection = createDeferredSection({
      id: "deferred",
      label: "Deferred",
      load,
    });
    render(<DeferredSection />);

    expect(screen.getByRole("region", { name: "Deferred" })).toHaveAttribute(
      "id",
      "deferred"
    );
    expect(load).not.toHaveBeenCalled();

    await act(async () => {
      intersect([{ isIntersecting: true }]);
    });

    expect(await screen.findByText("Deferred content")).toBeInTheDocument();
    expect(load).toHaveBeenCalledOnce();
  });

  it("loads when opened with its anchor in the URL", async () => {
    window.history.replaceState(null, "", "#deferred");
    const load = vi.fn(async () => ({
      default: function DeferredContent() {
        return <p>Deferred content</p>;
      },
    }));

    const DeferredSection = createDeferredSection({
      id: "deferred",
      label: "Deferred",
      load,
    });
    render(<DeferredSection />);

    expect(await screen.findByText("Deferred content")).toBeInTheDocument();
    expect(load).toHaveBeenCalledOnce();
  });
});
