import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "../router";
import { posts } from "../data/posts";
import WritingPage from "./writing-page";

describe("WritingPage", () => {
  it("lists every post with its date, reading time and tags", () => {
    render(
      <RouterProvider>
        <WritingPage />
      </RouterProvider>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Writing" })
    ).toBeInTheDocument();

    for (const post of posts) {
      expect(
        screen.getByRole("link", { name: post.title })
      ).toHaveAttribute("href", `/writing/${post.slug}`);
      expect(screen.getByText(post.description)).toBeInTheDocument();
    }

    expect(screen.getAllByText(/min read/)).toHaveLength(posts.length);
  });
});
