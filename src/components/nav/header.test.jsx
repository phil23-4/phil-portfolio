import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RouterProvider } from "../../router";
import Header from "./header";

function renderHeader(props) {
  return render(
    <RouterProvider>
      <Header {...props} />
    </RouterProvider>
  );
}

describe("Header", () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("toggles the page theme and persists the selection", async () => {
    renderHeader();

    const toggle = screen.getByRole("button", { name: "Switch to dark mode" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(toggle);

    expect(
      screen.getByRole("button", { name: "Switch to light mode" })
    ).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(document.documentElement).toHaveClass("dark");
      expect(window.localStorage.getItem("theme")).toBe("dark");
    });
  });

  it("loads the mobile menu on demand and closes it after navigation", async () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Open main menu" }));
    const homeLink = await screen.findByRole("link", { name: "Home" });

    expect(homeLink).toHaveAttribute("href", "/");
    fireEvent.click(homeLink);

    await waitFor(() => {
      expect(
        screen.queryByRole("link", { name: "Home" })
      ).not.toBeInTheDocument();
    });
  });

  it("links back to the project list in the project variant", () => {
    renderHeader({ variant: "project" });

    expect(screen.getByRole("link", { name: /all projects/i })).toHaveAttribute(
      "href",
      "/"
    );
  });
});
