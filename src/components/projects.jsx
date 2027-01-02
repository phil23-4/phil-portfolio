import { projects } from "../data/projects";
import LighthouseChart from "./lighthouse-chart";
import ProjectCard from "./project-card";
import Reveal from "./reveal";

export default function Projects() {
  return (
    <Reveal
      id="projects"
      aria-labelledby="projects-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="projects-title" className="label mt-12 sm:mt-16">
        Projects
      </h2>

      <div className="mt-12 flex flex-col">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <LighthouseChart />
    </Reveal>
  );
}
