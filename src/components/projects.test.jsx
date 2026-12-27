import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "../router";
import Projects from "./projects";

describe("Projects", () => {
  it("lists every project and links each to its case study", () => {
    render(
      <RouterProvider>
        <Projects />
      </RouterProvider>
    );

    expect(screen.getAllByRole("article")).toHaveLength(2);

    expect(
      screen.getByRole("heading", { name: "Visit Zimbabwe" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AMA Sunday Farmers Market" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Visit Zimbabwe" })
    ).toHaveAttribute("href", "/projects/visit-zimbabwe");
    expect(
      screen.getByRole("link", { name: "AMA Sunday Farmers Market" })
    ).toHaveAttribute("href", "/projects/ama-sunday-farmers-market");
  });
});
