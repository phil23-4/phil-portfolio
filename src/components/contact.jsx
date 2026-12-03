import { useForm } from "@formspree/react";

export default function Contact() {
  const [state, handleSubmit] = useForm("xrpkzgnp");
  const formErrors = state.errors?.getFormErrors() ?? [];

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
                <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-6 mt-1.5"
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
                      <h3 className="font-bold">Address</h3>
                      <address className="mt-1 text-sm leading-6 not-italic sm:text-base">
                        Suite 108 Equity House, Cnr Jason Moyo and Rezende,
                        Harare, Zimbabwe
                      </address>
                    </div>
                  </div>

                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-5 mt-1.5"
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
                        className="mt-2 inline-flex items-center gap-x-2 text-sm font-medium text-gray-600 hover:text-gray-800"
                        href="mailto:info@phillipchapita.com"
                      >
                        info@phillipchapita.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-x-4 py-5 sm:gap-x-7 sm:py-6">
                    <svg
                      className="flex-shrink-0 size-6 mt-1.5"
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
                className="order-1 mt-5 space-y-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-6 md:p-8 lg:order-2 dark:bg-slate-800"
                aria-label="Contact form"
                onSubmit={handleSubmit}
              >
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-gray-800"
                    htmlFor="contact-name"
                  >
                    Name
                  </label>
                  <input
                    className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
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
                    className="mb-2 block text-sm font-medium text-gray-800"
                    htmlFor="contact-email"
                  >
                    Email
                  </label>
                  <input
                    className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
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
                    className="mb-2 block text-sm font-medium text-gray-800"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    className="min-h-32 w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-emerald-300 dark:focus:ring-emerald-300/30"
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
                {state.succeeded && (
                  <p
                    className="text-sm font-medium text-emerald-700 dark:text-emerald-300"
                    role="status"
                  >
                    Thanks for your message. I’ll get back to you soon.
                  </p>
                )}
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
    </div>
  );
}
