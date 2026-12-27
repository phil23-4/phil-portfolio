import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "../router";
import Hero from "./hero";

describe("Hero", () => {
  it("introduces Phillip with accessible portfolio and contact actions", () => {
    render(
      <RouterProvider>
        <Hero />
      </RouterProvider>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "I find the story in the data, then build the software that puts it to work.",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "See my projects" })
    ).toHaveAttribute("href", "/#projects");
    expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
      "href",
      "/#contact"
    );
  });
});
