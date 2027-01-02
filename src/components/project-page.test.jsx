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
      imageWidth: 1351,
      imageHeight: 686,
      liveLink: "https://example.com",
      liveLinkLabel: "Visit the live site",
      sourceLink: "https://github.com/example/test-project",
      sourceLinkLabel: "View source",
      credit: "Personal test project",
      role: "Full-stack developer",
      timeline: "Personal project",
      constraints: ["A test constraint"],
      architecture: [{ title: "Test architecture", body: "A test architecture." }],
      keyDecisions: ["A test decision"],
      challenges: ["A test challenge"],
      lessons: ["A test lesson"],
      metrics: [{ value: "99%", label: "test reliability" }],
      stats: [{ value: "70", label: "items onboarded" }],
      comparison: {
        before: { title: "Before", body: "Manual workflow." },
        after: { title: "After", body: "Centralized workflow." },
      },
      problem: { intro: "A test problem.", points: [] },
      steps: [],
      outcome: "A test outcome.",
      tools: [],
      testimonial: {
        name: "A Test Client",
        context: "Test Project",
        paragraphs: ["A test recommendation."],
      },
    };

    render(
      <RouterProvider>
        <ProjectPage project={project} testimonial={project.testimonial} />
      </RouterProvider>
    );

    expect(
      screen.getByRole("img", {
        name: "Preview of the test project",
      })
    ).toHaveAttribute("loading", "lazy");
    expect(
      screen.getByRole("img", { name: "Preview of the test project" })
    ).toHaveAttribute("width", "1351");
    expect(screen.getByText("70")).toBeInTheDocument();
    expect(screen.getByText("items onboarded")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Before & after" })
    ).toBeInTheDocument();
    expect(screen.getByText("Personal test project")).toBeInTheDocument();
    expect(screen.getByText("Full-stack developer")).toBeInTheDocument();
    expect(screen.getByText("A test constraint")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Test architecture" })
    ).toBeInTheDocument();
    expect(screen.getByText("A test decision")).toBeInTheDocument();
    expect(screen.getByText("A test challenge")).toBeInTheDocument();
    expect(screen.getByText("A test lesson")).toBeInTheDocument();
    expect(screen.getByText("99%")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Visit the live site" })
    ).toHaveAttribute("href", "https://example.com");
    expect(
      screen.getByRole("link", { name: "View source" })
    ).toHaveAttribute("href", "https://github.com/example/test-project");
    expect(
      screen.getByRole("heading", { name: "Recommendation" })
    ).toBeInTheDocument();
    expect(screen.getByText("A test recommendation.")).toBeInTheDocument();
    expect(screen.getByText("A Test Client")).toBeInTheDocument();
  });
});
