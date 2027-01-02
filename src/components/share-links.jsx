import { useState } from "react";
import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { SITE_URL } from "../data/route-meta";

/**
 * Share controls for a writing post. The canonical URL is used rather than
 * window.location.href so a link copied from a preview deployment still points
 * at the live article.
 */
export default function ShareLinks({ slug, title }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}/writing/${slug}`;

  const channels = [
    {
      id: "linkedin",
      label: "LinkedIn",
      external: true,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      id: "x",
      label: "X",
      external: true,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
    {
      id: "email",
      label: "Email",
      external: false,
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`,
    },
  ];

  const canShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  async function handleShare() {
    try {
      await navigator.share({ title, url });
      track("Post Shared", { post: slug, channel: "native" });
    } catch {
      // The visitor dismissed the share sheet, or the platform refused it.
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track("Post Shared", { post: slug, channel: "copy" });
    } catch {
      // Clipboard access can be denied, or unavailable outside a secure context.
    }
  }

  return (
    <section aria-labelledby="share-title">
      <h2 id="share-title" className="label">
        Share
      </h2>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {canShare && (
          <button type="button" className="pill" onClick={handleShare}>
            Share
          </button>
        )}

        <button type="button" className="pill" onClick={handleCopy}>
          {copied ? "Link copied" : "Copy link"}
        </button>

        {channels.map((channel) => (
          <a
            key={channel.id}
            className="pill"
            href={channel.href}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noopener noreferrer" : undefined}
            onClick={() =>
              track("Post Shared", { post: slug, channel: channel.id })
            }
          >
            {channel.label}
          </a>
        ))}

        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Link copied to clipboard" : ""}
        </span>
      </div>
    </section>
  );
}

ShareLinks.propTypes = {
  slug: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};
