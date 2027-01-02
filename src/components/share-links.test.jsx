import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SITE_URL } from "../data/route-meta";
import ShareLinks from "./share-links";

const slug = "normalize-before-you-validate";
const title = "Normalize before you validate";
const url = `${SITE_URL}/writing/${slug}`;

describe("ShareLinks", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("offers copy, LinkedIn, X and email, and copies the canonical URL", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });

    render(<ShareLinks slug={slug} title={title} />);

    expect(
      screen.getByRole("heading", { name: "Share" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "LinkedIn" })
    ).toHaveAttribute(
      "href",
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    );
    expect(screen.getByRole("link", { name: "X" })).toHaveAttribute(
      "href",
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`
    );

    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));

    expect(writeText).toHaveBeenCalledWith(url);
    expect(
      await screen.findByRole("button", { name: "Link copied" })
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Link copied to clipboard"
    );
  });

  it("hides the native share control when the platform has no share sheet", () => {
    render(<ShareLinks slug={slug} title={title} />);

    expect(
      screen.queryByRole("button", { name: "Share" })
    ).not.toBeInTheDocument();
  });

  it("shows the native share control when navigator.share exists", () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, share });

    render(<ShareLinks slug={slug} title={title} />);

    fireEvent.click(screen.getByRole("button", { name: "Share" }));

    expect(share).toHaveBeenCalledWith({ title, url });
  });
});
