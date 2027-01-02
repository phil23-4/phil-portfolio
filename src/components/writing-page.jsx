import { track } from "@vercel/analytics";
import { Link } from "../router";
import { formatPostDate, posts, readingMinutes } from "../data/posts";

export default function WritingPage() {
  return (
    <div className="shell pt-16 pb-24 sm:pt-24">
      <hr className="rule" />

      <h1 className="label mt-12 sm:mt-16">Writing</h1>

      <p className="display mt-8 max-w-3xl text-2xl leading-[1.35] sm:text-3xl">
        Notes on data analysis, software engineering and the decisions behind the
        projects in this portfolio.
      </p>

      <div className="mt-14 flex flex-col">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border-t border-border py-10 first:border-t-0 first:pt-0"
          >
            <p className="text-sm text-muted-foreground">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {" \u00b7 "}
              {readingMinutes(post)} min read
            </p>

            <h2 className="display mt-4 text-2xl sm:text-3xl">
              <Link
                to={`/writing/${post.slug}`}
                className="transition-colors duration-200 hover:text-highlight"
                onClick={() =>
                  track("Post Link Clicked", {
                    post: post.slug,
                    location: "writing-index",
                  })
                }
              >
                {post.title}
              </Link>
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              {post.description}
            </p>

            {post.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
