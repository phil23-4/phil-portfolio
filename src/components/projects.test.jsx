import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Projects from "./projects";

describe("Projects", () => {
  it("shows the featured project and links to its website", () => {
    render(<Projects />);

    expect(
      screen.getByRole("heading", { name: "AMA Sunday Farmers Market" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /visit website/i })).toHaveAttribute(
      "href",
      "https://ama-sundays-market.vercel.app/"
    );
  });
});
