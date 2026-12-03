import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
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
});
