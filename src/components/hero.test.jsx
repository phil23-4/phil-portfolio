import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./hero";

describe("Hero", () => {
  it("introduces Phillip with accessible portfolio and contact actions", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Phillip F. Chapita",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("region", { name: "Phillip F. Chapita" })
    ).toHaveClass("dark:from-slate-950");
    expect(screen.getByRole("link", { name: /contact me/i })).toHaveAttribute(
      "href",
      "#contact"
    );
    expect(screen.getByRole("link", { name: /contact me/i })).toHaveClass(
      "dark:text-slate-100",
      "focus-visible:outline"
    );
    expect(
      screen.getByRole("link", { name: /browse portfolio/i })
    ).toHaveAttribute("href", "#projects");
    expect(
      screen.getByRole("link", { name: /browse portfolio/i })
    ).toHaveClass("focus-visible:outline");
    expect(screen.getByRole("link", { name: /contact me/i })).toHaveClass(
      "dark:text-slate-100"
    );
    expect(
      screen.getByRole("img", {
        name: "Illustration of Phillip Chapita sitting",
      })
    ).toHaveAttribute("width", "250");
    expect(
      screen.getByRole("img", {
        name: "Illustration of Phillip Chapita sitting",
      })
    ).toHaveAttribute("loading", "eager");
    expect(
      screen.getByRole("img", {
        name: "Illustration of Phillip Chapita sitting",
      })
    ).toHaveAttribute("fetchpriority", "high");
  });
});
