import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { education, experience } from "../data/experience";
import { resumes } from "../data/resumes";
import { skillGroups } from "../data/skills";
import ResumePage from "./resume-page";

describe("ResumePage", () => {
  it("presents the résumé from the shared data, with both PDF downloads", () => {
    render(<ResumePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Résumé" })
    ).toBeInTheDocument();

    for (const job of experience) {
      expect(
        screen.getByRole("heading", { name: job.role })
      ).toBeInTheDocument();
    }

    for (const entry of education) {
      expect(
        screen.getByRole("heading", { name: entry.name })
      ).toBeInTheDocument();
    }

    for (const group of skillGroups) {
      expect(
        screen.getByRole("heading", { name: group.name })
      ).toBeInTheDocument();
    }

    for (const resume of resumes) {
      expect(screen.getByRole("link", { name: resume.label })).toHaveAttribute(
        "href",
        resume.href
      );
    }
  });
});
