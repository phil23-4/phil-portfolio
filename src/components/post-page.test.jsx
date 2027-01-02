import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "../router";
import { posts } from "../data/posts";
import PostPage from "./post-page";

const post = posts.find(
  (entry) => entry.slug === "normalize-before-you-validate"
);

describe("PostPage", () => {
  it("renders the post body, metadata and sibling navigation", () => {
    render(
      <RouterProvider>
        <PostPage post={post} />
      </RouterProvider>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: post.title })
    ).toBeInTheDocument();

    expect(screen.getByText(/20 December 2026/)).toBeInTheDocument();
    expect(screen.getByText(/min read/)).toBeInTheDocument();

    for (const tag of post.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", { name: "Normalize, then validate" })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "One schema, many sources. Downstream code should never branch on the original file format."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(/class ExchangeFilingModel/)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /All writing/ })
    ).toHaveAttribute("href", "/writing");

    expect(
      screen.getByRole("link", {
        name: new RegExp(
          posts.find((entry) => entry.slug === "what-a-lighthouse-audit-surfaced")
            .title
        ),
      })
    ).toHaveAttribute("href", "/writing/what-a-lighthouse-audit-surfaced");
  });

  it("offers the analysis scripts for download", () => {
    const withDownloads = posts.find(
      (entry) => entry.slug === "rebuilding-a-retail-demand-analysis"
    );

    render(
      <RouterProvider>
        <PostPage post={withDownloads} />
      </RouterProvider>
    );

    for (const block of withDownloads.body.filter(
      (entry) => entry.type === "file"
    )) {
      const link = screen.getByRole("link", { name: new RegExp(block.name) });

      expect(link).toHaveAttribute("href", block.href);
      expect(link).toHaveAttribute("download");
    }
  });
});
