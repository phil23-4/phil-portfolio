import { useState } from "react";
import { track } from "@vercel/analytics";
import Reveal from "./reveal";

const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || "xrpkzgnp";
const endpoint = `https://formspree.io/f/${formId}`;

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submitting = status === "submitting";

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const message =
          data?.errors?.map((error) => error.message).join(" ") ||
          "Something went wrong sending your message. Please try again.";
        throw new Error(message);
      }

      form.reset();
      track("Contact Form Submitted");
      setStatus("success");
    } catch (error) {
      setErrorMessage(error.message);
      setStatus("error");
      track("Contact Form Failed");
    }
  }

  return (
    <Reveal
      id="contact"
      aria-labelledby="contact-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="contact-title" className="label mt-12 sm:mt-16">
        Contact
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="display text-5xl sm:text-6xl">Let&apos;s talk.</p>

          <p className="mt-6 text-lg text-muted-foreground">
            Open to full-time roles
          </p>

          <a
            className="link-underline mt-6 inline-block text-lg sm:text-xl"
            href="mailto:info@phillipchapita.com"
            onClick={() => track("Contact Email Clicked")}
          >
            info@phillipchapita.com
          </a>

          <dl className="mt-10 flex flex-col gap-6">
            <div>
              <dt className="label">Based in</dt>
              <dd className="mt-2 text-foreground">Shanghai, China</dd>
            </div>
            <div>
              <dt className="label">Focus</dt>
              <dd className="mt-2 text-muted-foreground">
                Data analysis &amp; software engineering
              </dd>
            </div>
          </dl>
        </div>

        <form
          aria-label="Contact form"
          className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2">
            <label className="label" htmlFor="contact-name">
              Name
            </label>
            <input
              className="field"
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="label" htmlFor="contact-email">
              Email
            </label>
            <input
              className="field"
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              className="field min-h-32 resize-y"
              id="contact-message"
              name="message"
              rows="5"
              placeholder="How can I help?"
              required
            />
          </div>

          <button
            className="btn mt-1 w-full disabled:cursor-wait disabled:opacity-70"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p
              className="flex items-start gap-2 text-sm leading-6 text-foreground"
              role="status"
            >
              <span className="text-highlight" aria-hidden="true">
                &#10003;
              </span>
              Thanks for your message. I&apos;ll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="text-sm leading-6 text-destructive" role="alert">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </Reveal>
  );
}
