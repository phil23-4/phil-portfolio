import { useEffect } from "react";

/** Updates the `content`/`href` of the first <head> node matching a CSS selector. */
function setAttribute(selector, attribute, value) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/**
 * Keeps <head> metadata in sync with the active route. The build-time prerender
 * step (scripts/prerender.mjs) writes the same values into each static HTML file
 * so crawlers and link unfurlers see them without running JavaScript; this hook
 * covers client-side navigation between those routes.
 */
export function useDocumentMeta({ title, description, url, schema }) {
  useEffect(() => {
    if (!title) return;

    document.title = title;
    setAttribute('meta[name="title"]', "content", title);
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('meta[property="og:title"]', "content", title);
    setAttribute('meta[property="og:description"]', "content", description);
    setAttribute('meta[property="og:url"]', "content", url);
    setAttribute('meta[name="twitter:title"]', "content", title);
    setAttribute('meta[name="twitter:description"]', "content", description);
    setAttribute('link[rel="canonical"]', "href", url);

    let schemaElement = document.head.querySelector("#route-schema");
    if (schema) {
      if (!schemaElement) {
        schemaElement = document.createElement("script");
        schemaElement.id = "route-schema";
        schemaElement.type = "application/ld+json";
        document.head.append(schemaElement);
      }
      schemaElement.textContent = JSON.stringify(schema);
    } else {
      schemaElement?.remove();
    }
  }, [title, description, url, schema]);
}
