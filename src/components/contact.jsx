import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";

const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || "xrpkzgnp";

export default function Contact() {
  const [state, handleSubmit] = useForm(formId);
  const formRef = useRef(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const formErrors = state.errors?.getFormErrors() ?? [];

  useEffect(() => {
    if (!state.succeeded) {
      return;
    }

    formRef.current?.reset();
    setShowSuccess(true);
  }, [state.succeeded]);

  return (
    <div aria-labelledby="contact-title">
      <div className="overflow-hidden bg-stone-100 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-bold tracking-wide uppercase leading-7 text-gray-800 sm:text-xl sm:leading-10">
            <span className="text-orange-600 "> /</span> Contact Me
          </p>
          <h2
            id="contact-title"
            className="mt-4 text-3xl font-bold tracking-tight leading-tight text-gray-800 sm:mt-6 sm:text-5xl sm:leading-10"
          >
            Get in touch
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:mt-5">
            If you have an inquiry regarding a web development project or a data analysis role, feel free to reach out directly.
          </p>

          <div>
            <div className="grid grid-cols-1 gap-5 md:gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
              <div className="order-2 mt-5 space-y-8 lg:order-1 lg:mt-8 lg:space-y-16">
                <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-sm sm:p-5 dark:bg-slate-800/70">
                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-6 mt-1.5 text-emerald-700 dark:text-emerald-300"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <div className="grow">
                      <h3 className="font-bold">Location</h3>
                      <address className="mt-1 text-sm leading-6 not-italic sm:text-base">
                        Shanghai, China
                      </address>
                    </div>
                  </div>

                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-5 mt-1.5 text-emerald-700 dark:text-emerald-300"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
                      <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
                    </svg>
                    <div className="grow">
                      <h3 className="font-bold">Contact me by email</h3>
                      <a
                        className="mt-2 inline-flex min-h-11 items-center gap-x-2 rounded-md text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:text-emerald-300 dark:hover:text-emerald-200 dark:focus-visible:outline-emerald-300"
                        href="mailto:info@phillipchapita.com"
                      >
                        info@phillipchapita.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-6 mt-1.5 text-emerald-700 dark:text-emerald-300"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3 11 18-5v12L3 14v-3z" />
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                    </svg>{" "}
                    <div className="grow">
                      <h3 className="font-bold">Available for work</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base">
                        I am currently open to full-time software engineering and data science opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <form
                className="order-1 mt-5 space-y-5 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm transition-colors sm:mt-8 sm:p-7 md:p-8 lg:order-2 dark:border-slate-700 dark:bg-slate-800"
                aria-label="Contact form"
                id="contactForm"
                ref={formRef}
                onSubmit={(event) => {
                  setShowSuccess(false);
                  handleSubmit(event);
                }}
              >
                <div className="mb-1 border-b border-gray-200 pb-4 dark:border-slate-700">
                  <h3 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
                    Send a message
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Fill out the form and I&apos;ll get back to you as soon as I
                    can.
                  </p>
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-gray-800"
                    htmlFor="contact-name"
                  >
                    Name
                  </label>
                  <input
                    className="min-h-12 w-full rounded-xl border border-slate-300 bg-stone-50 px-4 py-3 text-gray-900 placeholder:text-gray-500 transition-colors focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-gray-800"
                    htmlFor="contact-email"
                  >
                    Email
                  </label>
                  <input
                    className="min-h-12 w-full rounded-xl border border-slate-300 bg-stone-50 px-4 py-3 text-gray-900 placeholder:text-gray-500 transition-colors focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-gray-800"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    className="min-h-32 w-full resize-y rounded-xl border border-slate-300 bg-stone-50 px-4 py-3 text-gray-900 placeholder:text-gray-500 transition-colors focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="How can I help?"
                    required
                  />
                </div>
                <button
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none sm:w-auto dark:focus-visible:outline-emerald-300"
                  type="submit"
                  disabled={state.submitting}
                >
                  {state.submitting ? "Sending..." : "Send message"}
                </button>
                {formErrors.length > 0 && (
                  <p
                    className="text-sm font-medium text-red-700 dark:text-red-300"
                    role="alert"
                  >
                    {formErrors.map((error) => error.message).join(" ")}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
      {showSuccess && (
        <div
          className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-start gap-4 rounded-2xl border border-emerald-700/20 bg-white p-4 text-slate-800 shadow-xl dark:border-emerald-300/20 dark:bg-slate-800 dark:text-slate-100 sm:bottom-8 sm:right-8 sm:max-w-sm"
          role="status"
          aria-live="polite"
        >
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-300/15 dark:text-emerald-300" aria-hidden="true">
            ✓
          </span>
          <p className="grow text-sm font-medium leading-6">
            Thanks for your message. I&apos;ll get back to you soon.
          </p>
          <button
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-stone-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white dark:focus-visible:outline-emerald-300"
            type="button"
            aria-label="Dismiss success message"
            onClick={() => setShowSuccess(false)}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
