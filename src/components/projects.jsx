import amasunday from "../assets/images/amasunday.webp";
import ProjectCard from "./project-card";

const projects = [
  {
    id: 1,
    title: "AMA Sunday Farmers Market",
    challenge:
      "Local agricultural markets in Harare struggled with fragmented communication and decentralized vendor management, making it difficult for buyers and farmers to connect.",
    solution:
      "Developed a centralized, responsive web platform to facilitate direct farm-to-consumer sales. Built with Next.js and Tailwind CSS, the site features a streamlined registration process for vendors and a dynamic gallery for seasonal produce.",
    result:
      "Successfully onboarded 70 local farmers prior to launch and reduced vendor registration time by 50%.",
    link: "https://ama-sundays-market.vercel.app/",
    image: amasunday,
    tools: ["HTML", "React", "Tailwind CSS", "Next.js"],
  },
];
export default function Projects() {
  return (
    <div aria-labelledby="projects-title">
      <div className="overflow-hidden bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:pt-20">
            <p className="text-sm font-bold tracking-wide leading-7 text-gray-800 sm:text-xl sm:leading-10">
              <span className="text-orange-600"> /</span> MY PROJECTS
            </p>
            <h2
              id="projects-title"
              className="mt-4 text-3xl font-bold tracking-tight leading-tight text-gray-800 sm:mt-6 sm:text-5xl sm:leading-10"
            >
              What I&apos;ve built.
            </h2>
          </div>
          {projects.map(({ id, ...project }) => (
            <ProjectCard key={id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
