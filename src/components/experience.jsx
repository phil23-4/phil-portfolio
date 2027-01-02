import { track } from "@vercel/analytics";
import { experience } from "../data/experience";
import { resumes } from "../data/resumes";
import Reveal from "./reveal";

export default function Experience() {
  return (
    <Reveal
      id="experience"
      aria-labelledby="experience-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="experience-title" className="label mt-12 sm:mt-16">
        Experience
      </h2>

      <div className="mt-12 flex flex-col">
        {experience.map((job) => (
          <div
            key={job.company}
            className="grid gap-x-10 gap-y-3 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
          >
            <p className="text-sm text-faint">{job.date}</p>

            <div>
              <h3 className="display text-xl sm:text-2xl">{job.role}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{job.company}</p>

              <ul className="mt-5 flex flex-col gap-2 leading-7 text-muted-foreground">
                {job.achievements.map((achievement) => (
                  <li
                    key={
                      typeof achievement === "string"
                        ? achievement
                        : achievement.metric
                    }
                    className="flex gap-3"
                  >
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

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {resumes.map((resume) => (
          <a
            key={resume.id}
            className="btn-outline"
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("Resume Downloaded", {
                source: "experience",
                resume: resume.id,
              })
            }
          >
            {resume.label}
          </a>
        ))}
      </div>
    </Reveal>
  );
}
