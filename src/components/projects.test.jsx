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

    expect(screen.getAllByRole("article")).toHaveLength(3);

    expect(
      screen.getByRole("heading", { name: "Visit Zimbabwe" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Gamblers Hotline Zimbabwe" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Financial Pipeline Extractor" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Visit Zimbabwe" })
    ).toHaveAttribute("href", "/projects/visit-zimbabwe");
    expect(
      screen.getByRole("link", { name: "Gamblers Hotline Zimbabwe" })
    ).toHaveAttribute("href", "/projects/gamblers-hotline-zimbabwe");
    expect(
      screen.getByRole("link", { name: "Financial Pipeline Extractor" })
    ).toHaveAttribute("href", "/projects/financial-pipeline");

    expect(
      screen.getByRole("img", {
        name: "Preview of the Gamblers Hotline Zimbabwe support platform",
      })
    ).toHaveAttribute("loading", "lazy");
    expect(
      screen.getByRole("img", {
        name: "Preview of the Gamblers Hotline Zimbabwe support platform",
      })
    ).toHaveAttribute("width", "3380");
    expect(
      screen.getByRole("img", {
        name: "Preview of the Gamblers Hotline Zimbabwe support platform",
      })
    ).toHaveAttribute("height", "1848");
    expect(
      screen.getByRole("img", {
        name: "Architecture diagram for the Financial Pipeline Extractor",
      })
    ).toHaveAttribute("width", "1351");
  });
});
