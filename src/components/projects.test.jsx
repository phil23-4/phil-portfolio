import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Projects from "./projects";

describe("Projects", () => {
  it("shows the featured project and links to its website", () => {
    render(<Projects />);

    expect(
      screen.getByRole("heading", { name: "AMA Sunday Farmers Market" })
    ).toBeInTheDocument();
    expect(screen.getByRole("article")).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Preview of the AMA Sunday Farmers Market website",
      })
    ).toHaveClass("aspect-[16/9]");
    expect(screen.getByRole("link", { name: /visit website/i })).toHaveAttribute(
      "href",
      "https://ama-sundays-market.vercel.app/"
    );
    expect(screen.getByText("The Challenge:", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("The Solution:", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("The Result:", { exact: true })).toBeInTheDocument();
    expect(
      screen.getByText(/Successfully onboarded 70 local farmers/)
    ).toBeInTheDocument();
  });
});
