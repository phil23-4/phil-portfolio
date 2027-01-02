import PropTypes from "prop-types";

/**
 * Read-only code excerpt with a title and the source path it came from. Kept
 * dependency-free (no highlighter) so the case studies stay on the same bundle
 * budget as the rest of the site; monospace rendering plus a labelled source
 * path is enough to make an excerpt verifiable.
 */
export default function CodeSample({ title, file, language, code }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-5 py-4">
        <span className="text-sm font-medium text-foreground">{title}</span>
        {language && (
          <span className="rounded border border-border px-1.5 py-0.5 text-[0.625rem] font-medium uppercase tracking-wider text-faint">
            {language}
          </span>
        )}
        {file && (
          <span className="ml-auto font-mono text-xs text-faint">{file}</span>
        )}
      </figcaption>
      <pre className="overflow-x-auto px-5 py-5 text-[0.8125rem] leading-6">
        <code className="font-mono text-muted-foreground">{code}</code>
      </pre>
    </figure>
  );
}

CodeSample.propTypes = {
  title: PropTypes.string.isRequired,
  code: PropTypes.string.isRequired,
  file: PropTypes.string,
  language: PropTypes.string,
};
