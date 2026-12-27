import { education } from "../data/experience";
import Reveal from "./reveal";

export default function Education() {
  return (
    <Reveal
      id="education"
      aria-labelledby="education-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="education-title" className="label mt-12 sm:mt-16">
        Education
      </h2>

      <div className="mt-12 flex flex-col">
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
    </Reveal>
  );
}
