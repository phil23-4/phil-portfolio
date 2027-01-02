import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { testimonials } from "../data/testimonials";
import Testimonial from "./testimonial";

const testimonial = testimonials[0];

describe("Testimonial", () => {
  it("renders the recommendation verbatim with its attribution", () => {
    render(<Testimonial />);

    expect(
      screen.getByRole("heading", { name: "Recommendation" })
    ).toBeInTheDocument();

    for (const paragraph of testimonial.paragraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }

    expect(screen.getByText(testimonial.name)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(testimonial.context))).toBeInTheDocument();
  });
});
