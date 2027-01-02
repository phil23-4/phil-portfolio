/*
 * Verbatim (lightly trimmed) excerpts from the public financial-pipeline
 * repository at github.com/phil23-4/financial-pipeline.
 *
 * Kept in its own module with no bundled-asset imports so both the case study
 * (src/data/projects.js) and the writing section (src/data/posts.js) can use
 * the same excerpt, and so scripts/prerender.mjs can import it from plain Node.
 */
export const schemasSnippet = {
  title: "Normalizing filing metadata before it reaches the database",
  file: "src/fin_pipeline/models/schemas.py",
  language: "python",
  code: `class ExchangeFilingModel(BaseModel):
    filingId: str
    companyTicker: str
    exchange: str
    filingType: str
    filingDate: Optional[str] = None
    source: str
    documentHash: Optional[str] = None
    documentText: Optional[str] = None
    documentTables: Optional[List[DocumentTableSchema]] = Field(
        default_factory=list
    )

    @field_validator("filingDate", mode="before")
    @classmethod
    def format_date(cls, value):
        if isinstance(value, datetime):
            return value.strftime("%Y-%m-%dT%H:%M:%SZ")
        if isinstance(value, str) and len(value) == 10:
            return f"{value}T00:00:00Z"
        return value`,
};

export const retrySnippet = {
  title: "Retrying fragile calls instead of failing an entire batch",
  file: "src/fin_pipeline/utils/retry.py",
  language: "python",
  code: `def retry_with_backoff(
    max_attempts: int = 3,
    initial_delay: float = 1.0,
    max_delay: float = 60.0,
    backoff_factor: float = 2.0,
    retryable_exceptions: Tuple[Type[Exception], ...] = (
        IOError, OSError, TimeoutError
    ),
) -> Callable:
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        def wrapper(*args, **kwargs) -> Any:
            attempt = 0
            delay = initial_delay

            while attempt < max_attempts:
                try:
                    return func(*args, **kwargs)
                except retryable_exceptions as e:
                    attempt += 1
                    if attempt >= max_attempts:
                        log.error(f"Max retries exceeded: {e}")
                        raise
                    log.warning(f"Attempt {attempt} failed: {e}")
                    time.sleep(delay)
                    delay = min(delay * backoff_factor, max_delay)

        return wrapper
    return decorator`,
};

/*
 * Not from the pipeline. This is the OpenUI Lang program from the 2027-01-02
 * spike, kept verbatim so the writing section can show the input beside the
 * parser's reply.
 */
export const openuiSnippet = {
  title: "A valid-looking program, and what the runtime said back",
  file: "written against browser-bundle 0.2 (react-lang 1.0, react-ui 0.18)",
  language: "text",
  code: `root = Card([heading, tbl, chart, note])
heading = TextContent("Lighthouse audits", "large-heavy")
tbl = Table(cols, rows)
cols = [Col("Project", "string"), Col("Performance", "number")]
rows = [["ZivaZim", 92], ["Gamblers Hotline Zimbabwe", 92]]
chart = BarChart(labels, [perf, a11y, seo], "grouped")
note = Callout("warning", "Accessibility is the weak number", "...")

# What the parser returned:
# 1. With the root the published system prompt requires:
#    unknown-component  Unknown component "Stack" — not found in catalog
#                       or builtins.
# 2. With the documented Table signature:
#    excess-args        Table takes 1 arg(s), got 2 (1 excess dropped).
#                       The table still rendered — with the column types,
#                       "string" and "number", where the data belonged.`,
};

