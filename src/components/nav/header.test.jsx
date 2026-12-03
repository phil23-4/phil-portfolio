import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Header from "./header";

describe("Header theme toggle", () => {
  afterEach(cleanup);

  it("toggles the page theme and persists the selection", async () => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    render(<Header />);

    const themeButtons = screen.getAllByRole("button", {
      name: "Switch to dark mode",
    });

    expect(themeButtons[0]).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(themeButtons[0]);
    expect(
      await screen.findAllByRole("button", { name: "Switch to light mode" })
    ).toHaveLength(2);
    await waitFor(() => {
      expect(document.documentElement).toHaveClass("dark");
      expect(window.localStorage.getItem("theme")).toBe("dark");
    });

  });

  it("loads the mobile menu on demand and closes it after navigation", async () => {
    render(<Header />);

    fireEvent.click(screen.getByRole("button", { name: "Open main menu" }));
    const portfolioLink = await screen.findByRole("link", { name: "Portfolio" });

    expect(portfolioLink).toHaveAttribute("href", "#projects");
    fireEvent.click(portfolioLink);

    await waitFor(() => {
      expect(
        screen.queryByRole("link", { name: "Portfolio" })
      ).not.toBeInTheDocument();
    });
  });
});
