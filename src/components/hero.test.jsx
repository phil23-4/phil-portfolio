import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./hero";

describe("Hero", () => {
  it("introduces Phillip and provides contact and resume links", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Phillip F. Chapita",
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /contact me/i })).toHaveAttribute(
      "href",
      "#contact"
    );
    expect(screen.getByRole("link", { name: /download cv/i })).toHaveAttribute(
      "href",
      "/phillip_chapita_cv.pdf"
    );
    expect(screen.getByText("Java")).toBeInTheDocument();
    expect(screen.getByText("Node.js")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
  });
});
