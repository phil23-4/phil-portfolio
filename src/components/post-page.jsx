import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { Link } from "../router";
import {
  formatPostDate,
  getPostNavigation,
  readingMinutes,
} from "../data/posts";
import CodeSample from "./code-sample";
import ShareLinks from "./share-links";

/** Renders one body block. The block set is defined in src/data/posts.js. */
function Block({ block }) {
  if (block.type === "h2") {
    return (
      <h2 className="display mt-14 text-2xl sm:text-3xl">{block.text}</h2>
    );
  }

  if (block.type === "ul") {
    return (
      <ul className="mt-6 flex flex-col gap-3 text-muted-foreground">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className="mt-3 size-1.5 shrink-0 rounded-full bg-faint"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "code") {
    return (
      <div className="mt-8">
        <CodeSample {...block.snippet} />
      </div>
    );
  }

  if (block.type === "figure") {
    return (
      <figure className="mt-10">
        <img
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
          className="w-full rounded-lg border border-border bg-background"
        />
        {block.caption && (
          <figcaption className="mt-3 text-sm text-faint">
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (block.type === "file") {
    return (
      <a
        href={block.href}
        download
        className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-faint"
      >
        <span aria-hidden="true" className="text-faint">
          &darr;
        </span>
        <span className="font-mono text-sm text-foreground">{block.name}</span>
        {block.note && (
          <span className="text-sm text-faint">{block.note}</span>
        )}
      </a>
    );
  }

  return (
    <p className="mt-6 text-lg leading-8 text-muted-foreground">{block.text}</p>
  );
}

Block.propTypes = {
  block: PropTypes.shape({
    type: PropTypes.string.isRequired,
    text: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.string),
    snippet: PropTypes.object,
    src: PropTypes.string,
    alt: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    caption: PropTypes.string,
    href: PropTypes.string,
    name: PropTypes.string,
    note: PropTypes.string,
  }).isRequired,
};

export default function PostPage({ post }) {
  const navigation = getPostNavigation(post.slug);

  return (
    <article className="shell pt-16 pb-24 sm:pt-24">
      <p className="label">Writing</p>

      <h1 className="display mt-6 max-w-4xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
        {post.title}
      </h1>

      <p className="mt-6 text-sm text-muted-foreground">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        {" \u00b7 "}
        {readingMinutes(post)} min read
      </p>

      {post.tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-12 max-w-2xl">
        {post.body.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>

      <div className="mt-16">
        <ShareLinks slug={post.slug} title={post.title} />
      </div>

      <hr className="rule mt-20 sm:mt-28" />
      <nav
        aria-label="Post navigation"
        className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        {navigation.previous ? (
          <Link
            to={`/writing/${navigation.previous.slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            onClick={() =>
              track("Post Link Clicked", {
                post: post.slug,
                related_post: navigation.previous.slug,
                direction: "previous",
              })
            }
          >
            <span aria-hidden="true">&larr;</span> {navigation.previous.title}
          </Link>
        ) : (
          <span />
        )}
        {navigation.next && (
          <Link
            to={`/writing/${navigation.next.slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            onClick={() =>
              track("Post Link Clicked", {
                post: post.slug,
                related_post: navigation.next.slug,
                direction: "next",
              })
            }
          >
            {navigation.next.title} <span aria-hidden="true">&rarr;</span>
          </Link>
        )}
      </nav>
      <Link
        to="/writing"
        className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">&larr;</span> All writing
      </Link>
    </article>
  );
}

PostPage.propTypes = {
  post: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    body: PropTypes.array.isRequired,
  }).isRequired,
};
