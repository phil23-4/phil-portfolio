import { describe, expect, it } from "vitest";
import { render, within } from "@testing-library/react";
import About from "./about";

describe("About", () => {
  it("reserves intrinsic space for its illustrations", () => {
    const { container } = render(<About />);
    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(3);
    for (const image of images) {
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
      expect(Number(image.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(image.getAttribute("height"))).toBeGreaterThan(0);
    }
  });

  it("shows each work experience as achievement bullet points", () => {
    const { container } = render(<About />);

    const experienceHeading = [...container.querySelectorAll("h3")].find(
      (heading) => heading.textContent === "Work Experience"
    );
    const experience = experienceHeading.parentElement;
    const firstTimelineItem = experience.querySelector(".mt-8 > div");
    const lists = within(experience).getAllByRole("list");

    expect(firstTimelineItem).toHaveClass("flex-col");
    expect(lists).toHaveLength(3);
    expect(within(lists[0]).getAllByRole("listitem")).toHaveLength(3);
    expect(within(lists[0]).getByText("20%", { exact: true })).toBeInTheDocument();
    expect(
      within(lists[1]).getByText(/Delivered 4 client projects on time/)
    ).toBeInTheDocument();
    expect(
      within(lists[2]).getByText("15%", { exact: true })
    ).toBeInTheDocument();
    expect(
      within(lists[2]).getByText("15%", { exact: true }).tagName
    ).toBe("STRONG");
  });
});
