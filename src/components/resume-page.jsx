import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { education, experience } from "../data/experience";
import { resumes } from "../data/resumes";
import { skillGroups } from "../data/skills";

/*
 * An indexable, linkable version of the two PDF résumés. The content comes from
 * the same modules the homepage sections use, so the two cannot drift apart.
 */

const profile =
  "I combine applied statistics with full-stack engineering, using data to understand problems and software to turn those answers into reliable, usable products.";

const links = [
  { label: "info@phillipchapita.com", href: "mailto:info@phillipchapita.com" },
  { label: "github.com/phil23-4", href: "https://github.com/phil23-4" },
  {
    label: "linkedin.com/in/phillip-francis-chapita",
    href: "https://www.linkedin.com/in/phillip-francis-chapita",
  },
];

function Achievement({ achievement }) {
  return (
    <li className="flex gap-3">
      <span
        className="mt-3 size-1 shrink-0 rounded-full bg-faint"
        aria-hidden="true"
      />
      <span>
        {typeof achievement === "string" ? (
          achievement
        ) : (
          <>
            {achievement.before}
            <strong className="font-medium text-foreground">
              {achievement.metric}
            </strong>
            {achievement.after}
          </>
        )}
      </span>
    </li>
  );
}

Achievement.propTypes = {
  achievement: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({
      before: PropTypes.string.isRequired,
      metric: PropTypes.string.isRequired,
      after: PropTypes.string.isRequired,
    }),
  ]).isRequired,
};

export default function ResumePage() {
  return (
    <div className="shell pt-16 pb-24 sm:pt-24">
      <hr className="rule" />

      <h1 className="label mt-12 sm:mt-16">Résumé</h1>

      <header className="mt-8">
        <p className="display text-4xl leading-tight sm:text-5xl">
          Phillip Francis Chapita
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          Data Analyst &amp; Software Developer
        </p>
        <p className="mt-1 text-muted-foreground">Shanghai, China</p>

        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
          {links.map((link) => (
            <li key={link.href}>
              <a
                className="link-underline"
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        {resumes.map((resume) => (
          <a
            key={resume.id}
            className="btn-outline"
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("Resume Downloaded", {
                source: "resume-page",
                resume: resume.id,
              })
            }
          >
            {resume.label}
          </a>
        ))}
      </div>

      <section aria-labelledby="resume-profile">
        <h2 id="resume-profile" className="label mt-16">
          Profile
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
          {profile}
        </p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="label mt-16">
          Experience
        </h2>

        <div className="mt-8 flex flex-col">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid gap-x-10 gap-y-3 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
            >
              <p className="text-sm text-faint">{job.date}</p>

              <div>
                <h3 className="display text-xl sm:text-2xl">{job.role}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {job.company}
                </p>

                <ul className="mt-5 flex flex-col gap-2 leading-7 text-muted-foreground">
                  {job.achievements.map((achievement) => (
                    <Achievement
                      key={
                        typeof achievement === "string"
                          ? achievement
                          : achievement.metric
                      }
                      achievement={achievement}
                    />
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tools.map((tool) => (
                    <span key={tool} className="pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education" className="label mt-16">
          Education
        </h2>

        <div className="mt-8 flex flex-col">
          {education.map((entry) => (
            <div
              key={entry.name}
              className="grid gap-x-10 gap-y-3 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
            >
              <p className="text-sm text-faint">{entry.date}</p>

              <div>
                <h3 className="display text-xl sm:text-2xl">{entry.name}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {entry.school}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills" className="label mt-16">
          Skills
        </h2>

        <div className="mt-8 flex flex-col">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-10 gap-y-3 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
            >
              <h3 className="text-sm text-faint">{group.name}</h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
