import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { getProject } from "../data/projects";
import { RouterProvider } from "../router";
import ProjectPage from "./project-page";

describe("ProjectPage", () => {
  it("renders the case-study visual evidence and project credit", () => {
    render(
      <RouterProvider>
        <ProjectPage project={getProject("ama-sunday-farmers-market")} />
      </RouterProvider>
    );

    expect(
      screen.getByRole("img", {
        name: "Preview of the AMA Sunday Farmers Market website",
      })
    ).toHaveAttribute("loading", "lazy");
    expect(screen.getByText("70")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Before & after" })
    ).toBeInTheDocument();
    expect(screen.getByText("Built for AMA Sunday Farmers Market")).toBeInTheDocument();
  });
});
