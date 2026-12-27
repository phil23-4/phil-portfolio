import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { Link } from "../router";

function siteLabel(url) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectCard({ project }) {
  const {
    slug,
    title,
    category,
    summary,
    outcome,
    liveLink,
    liveLinkLabel,
    sourceLink,
    sourceLinkLabel,
    tools,
    image,
    cardImage,
    imageAlt,
    imageWidth,
    imageHeight,
    cardImageWidth,
    cardImageHeight,
  } = project;
  const href = `/projects/${slug}`;
  const externalLinks = [
    liveLink && {
      href: liveLink,
      label: liveLinkLabel || "Visit the live site",
      type: "live",
    },
    sourceLink && {
      href: sourceLink,
      label: sourceLinkLabel || "View source",
      type: "source",
    },
  ].filter(Boolean);

  return (
    <article className="group grid gap-x-10 gap-y-3 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]">
      <p className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
        {category}
      </p>

      <div>
        <h3 className="display text-2xl sm:text-3xl">
          <Link
            to={href}
            className="transition-colors duration-200 group-hover:text-highlight"
            onClick={() =>
              track("Case Study Link Clicked", {
                project: slug,
                location: "card",
              })
            }
          >
            {title}
          </Link>
        </h3>

        <p className="mt-4 leading-7 text-muted-foreground">{summary}</p>

        {(cardImage || image) && (
          <div className="group/thumb mt-6 overflow-hidden rounded-lg border border-border">
            <img
              src={cardImage || image}
              alt={imageAlt}
              width={cardImageWidth || imageWidth}
              height={cardImageHeight || imageHeight}
              loading="lazy"
              decoding="async"
              className="aspect-[2/1] w-full object-cover object-top transition-transform duration-700 group-hover/thumb:scale-[1.02]"
            />
          </div>
        )}

        {outcome && (
          <ul className="mt-4 flex flex-col gap-2 leading-7 text-muted-foreground">
            <li className="flex gap-3">
              <span
                className="mt-3 size-1.5 shrink-0 rounded-full bg-faint"
                aria-hidden="true"
              />
              <span>{outcome}</span>
            </li>
          </ul>
        )}

        {tools.length > 0 && (
          <p className="mt-5 text-sm text-muted-foreground">{tools.join(" \u00b7 ")}</p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            to={href}
            className="link-underline inline-flex items-center gap-1.5 text-sm"
            onClick={() =>
              track("Case Study Link Clicked", {
                project: slug,
                location: "card",
              })
            }
          >
            Read the full story
            <span
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </Link>

          {externalLinks.map((externalLink) => (
            <a
              key={externalLink.type}
              href={externalLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-faint transition-colors hover:text-foreground"
              onClick={() =>
                track("Project Link Clicked", {
                  project: slug,
                  location: "card",
                  link_type: externalLink.type,
                })
              }
            >
              {externalLink.label} ({siteLabel(externalLink.href)})
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    outcome: PropTypes.string,
    liveLink: PropTypes.string,
    liveLinkLabel: PropTypes.string,
    sourceLink: PropTypes.string,
    sourceLinkLabel: PropTypes.string,
    image: PropTypes.string,
    cardImage: PropTypes.string,
    imageAlt: PropTypes.string,
    imageWidth: PropTypes.number,
    imageHeight: PropTypes.number,
    cardImageWidth: PropTypes.number,
    cardImageHeight: PropTypes.number,
    tools: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};
