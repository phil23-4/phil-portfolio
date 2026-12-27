import { skillGroups } from "../data/skills";
import Reveal from "./reveal";

export default function Skills() {
  return (
    <Reveal
      id="skills"
      aria-labelledby="skills-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="skills-title" className="label mt-12 sm:mt-16">
        Skills
      </h2>

      <div className="mt-12 flex flex-col">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-x-10 gap-y-4 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
          >
            <p className="text-sm text-muted-foreground">{group.name}</p>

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
    </Reveal>
  );
}
