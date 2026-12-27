import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "../router";
import ProjectPage from "./project-page";

describe("ProjectPage", () => {
  it("renders the case-study visual evidence and project credit", () => {
    const project = {
      slug: "test-project",
      title: "Test Project",
      category: "Front-end",
      summary: "A test project.",
      image: "/test-project.webp",
      imageAlt: "Preview of the test project",
      credit: "Personal test project",
      stats: [{ value: "70", label: "items onboarded" }],
      comparison: {
        before: { title: "Before", body: "Manual workflow." },
        after: { title: "After", body: "Centralized workflow." },
      },
      problem: { intro: "A test problem.", points: [] },
      steps: [],
      outcome: "A test outcome.",
      tools: [],
    };

    render(
      <RouterProvider>
        <ProjectPage project={project} />
      </RouterProvider>
    );

    expect(
      screen.getByRole("img", {
        name: "Preview of the test project",
      })
    ).toHaveAttribute("loading", "lazy");
    expect(screen.getByText("70")).toBeInTheDocument();
    expect(screen.getByText("items onboarded")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Before & after" })
    ).toBeInTheDocument();
    expect(screen.getByText("Personal test project")).toBeInTheDocument();
  });
});
