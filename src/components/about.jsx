// src/components/About.js
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faJava,
  faCss3Alt,
  faNodeJs,
  faPython,
  faFigma,
  faReact,
  faHtml5,
  faJs,
  faCss3,
  faMicrosoft,
} from "@fortawesome/free-brands-svg-icons";
import work from "../assets/images/work.svg";
import person from "../assets/images/person.svg";
import standing from "../assets/images/standing.svg";

const experience = [
  {
    date: "July 2024 - Present",
    role: "Software Developer (Remote Freelancer)",
    company: "CETNOPH Enterprises",
    achievements: [
      "Engineered and shipped high-quality cross-platform digital experiences and design systems for diverse clients using React, JavaScript, and CSS.",
      "Collaborated with design teams using Figma to translate wireframes into responsive, user-centric web applications.",
      {
        before: "Improved page load times by ",
        metric: "20%",
        after: " across client sites by optimizing React components.",
      },
    ],
    tools: [
      {
        id: 0,
        name: "React",
        icon: faReact,
      },
      {
        id: 1,
        name: "Figma",
        icon: faFigma,
      },
      {
        id: 2,
        name: "Javascript",
        icon: faJs,
      },
      {
        id: 3,
        name: "CSS",
        icon: faCss3Alt,
      },
    ],
  },
  {
    date: "Jan - June 2024",
    role: "Web Developer",
    company: "Freelancer",
    achievements: [
      "Developed and deployed production-ready code for client websites using HTML, CSS, and React.",
      "Conducted rigorous quality assurance and cross-browser testing to ensure mobile responsiveness and bug-free deployment.",
      {
        before: "Delivered 4 client projects on time, maintaining a ",
        metric: "100%",
        after: " client satisfaction rate.",

      },
    ],
    tools: [
      {
        id: 0,
        name: "HTML",
        icon: faHtml5,
      },
      {
        id: 1,
        name: "CSS",
        icon: faCss3Alt,
      },
      {
        id: 2,
        name: "React",
        icon: faReact,
      },
    ],
  },
  {
    date: "2021 - 2023",
    role: "Data Analyst",
    company: "Talk City (PVT) Ltd",
    achievements: [
      "Analyzed historical sales data to uncover consumer trends and purchasing patterns.",
      "Built predictive models in Python and applied regression analysis to forecast future sales demand.",
      {
        before: "Improved inventory management by ",
        metric: "15%",
        after:
          ", reducing stock shortages and optimizing supply chain planning.",
      },
    ],
    tools: [
      {
        id: 0,
        name: "Python",
        icon: faPython,
      },
      {
        id: 1,
        name: "Excel",
        icon: faMicrosoft,
      },
    ],
  },
];

const education = [
  {
    name: "MSc. Applied Statistics",
    date: "2018 - 2021",
    school: "Zhejiang University of Science and Technology (Hangzhou, China)",
  },
  {
    name: "BSc. Computer Science and Technology",
    date: "2014 - 2018",
    school: "Zhejiang University of Science and Technology (Hangzhou, China)",
  },
];
const skills = [
  {
    id: "0",
    name: "HTML",
    icon: faHtml5,
  },
  {
    id: "1",
    name: "CSS",
    icon: faCss3,
  },
  {
    id: "2",
    name: "Java",
    icon: faJava,
  },
  {
    id: "3",
    name: "Python",
    icon: faPython,
  },
  {
    id: "4",
    name: "Javascript",
    icon: faJs,
  },
  {
    id: "5",
    name: "Node.js",
    icon: faNodeJs,
  },
];
export default function About() {
  return (
    <div aria-labelledby="about-title">
      <div className="overflow-hidden bg-stone-100 py-24 lg:pt-40">
        <div className="mx-auto max-w-6xl px-10 lg:px-8">
          <p className="text-xl font-bold tracking-wide uppercase leading-10 text-gray-800 sm:text-xl">
            <span className="text-orange-600 "> /</span> About Me
          </p>
          <div className="flex flex-col md:flex-row">
            <div className="basis-1/2 md:basis-2/4">
              <h2
                id="about-title"
                className="text-2xl font-bold tracking-wide leading-10 text-gray-800 sm:text-5xl mt-6"
              >
                A bit about myself
              </h2>
              <p className="mt-6 text-base leading-7 text-pretty text-gray-600">
                I am a developer from Zimbabwe with a dual focus: building scalable software and analyzing complex data.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600">
                My journey began with a Bachelor’s degree in Computer Science, where I developed a strong foundation in software architecture and problem-solving. I later pursued a Master’s degree in Applied Statistics because I wanted to understand the data driving user behavior and business decisions.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Today, I work at the intersection of code and data. Whether I am engineering a responsive front-end interface, backend services, or building regression models to forecast sales trends, my goal is to deliver software that is both functional and data-driven.
              </p>
            </div>
            <div className="basis-1/2 md:basis-1/3">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={person}
                  alt=""
                  width="414"
                  height="456"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full scale-x-[-1]"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="basis-full md:basis-1/2 order-3 md:order-none">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={standing}
                  alt=""
                  width="314"
                  height="410"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="basis-full md:basis-1/2">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h3 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                  Work Experience
                </h3>
                {/* <!-- Timeline --> */}
                <div className="mt-8">
                  {/* <!-- Item --> */}
                  {experience.map((exp) => (
                    <div key={exp.company} className="flex gap-x-4">
                      {/* <!-- Left Content --> */}
                      <div className="w-1/4 text-end">
                        <span className="text-xs font-semibold text-gray-800">
                          {exp.date}
                        </span>
                      </div>
                      {/* <!-- End Left Content --> */}

                      {/* <!-- Icon --> */}
                      <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200">
                        <div className="relative z-10 size-7 flex justify-center items-center">
                          <div className="size-2 rounded-full bg-gray-400"></div>
                        </div>
                      </div>
                      {/* <!-- End Icon --> */}

                      {/* <!-- Right Content --> */}
                      <div className="grow pt-0.5 pb-8 w-3/4">
                        <h4 className="flex gap-x-1.5 font-bold text-gray-800">
                          {exp.role} @ {exp.company}
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 ps-5 text-gray-600 leading-6 text-pretty">
                          {exp.achievements.map((achievement) => (
                            <li
                              key={
                                typeof achievement === "string"
                                  ? achievement
                                  : achievement.metric
                              }
                            >
                              {typeof achievement === "string" ? (
                                achievement
                              ) : (
                                <>
                                  {achievement.before}
                                  <strong className="font-bold text-emerald-700 dark:text-emerald-300">
                                    {achievement.metric}
                                  </strong>
                                  {achievement.after}
                                </>
                              )}
                            </li>
                          ))}
                        </ul>

                        {exp.tools.map((tool) => (
                          <div
                            key={tool.id}
                            className="mt-1 -ms-1 p-1 inline-flex items-center gap-x-2 text-sm  border border-transparent text-slate-900 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none"
                          >
                            <FontAwesomeIcon
                              icon={tool.icon}
                              className="flex-shrink-0 size-5  stroke-current text-slate-800"
                              fill="none"
                            />
                            <span className="ml-0">{tool.name}</span>
                          </div>
                        ))}
                      </div>
                      {/* <!-- End Right Content --> */}
                    </div>
                  ))}
                  <a
                    className="group flex group-hover:scale-x-105 mt-8 items-center gap-2 text-sm font-medium text-gray-800 hover:text-gray-500"
                    href="/phillip_chapita_cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Full Resume
                    <svg
                      className="flex-shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  {/* <!-- End Item --> */}
                </div>
                {/* <!-- End Timeline --> */}
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="basis-full md:basis-1/2">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h3 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                  Education History
                </h3>
                {/* <!-- Timeline --> */}
                <div className="mt-8">
                  {/* <!-- Item --> */}
                  {education.map((edu) => (
                    <div key={edu.name} className="flex gap-x-3">
                      {/* <!-- Left Content --> */}
                      <div className="text-start">
                        <span className="text-xs font-semibold text-gray-700">
                          {edu.date}
                        </span>
                      </div>
                      {/* <!-- End Left Content --> */}

                      {/* <!-- Icon --> */}
                      <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200">
                        <div className="relative z-10 size-7 flex justify-center items-center">
                          <div className="size-2 rounded-full bg-gray-400"></div>
                        </div>
                      </div>
                      {/* <!-- End Icon --> */}

                      {/* <!-- Right Content --> */}
                      <div className="grow pt-0.5 pb-8">
                        <h4 className="flex gap-x-1.5 font-bold text-gray-800">
                          {edu.name}
                        </h4>
                        <p className="flex gap-x-1.5 text-sm text-gray-800">
                          {edu.school}
                        </p>
                      </div>
                      {/* <!-- End Right Content --> */}
                    </div>
                  ))}
                  <a
                    className="group flex group-hover:scale-x-105 mt-8 items-center gap-2 text-sm font-medium text-gray-800 hover:text-gray-500"
                    href="/phillip_chapita_cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Full Resume
                    <svg
                      className="flex-shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  {/* <!-- End Item --> */}
                </div>
                {/* <!-- End Timeline --> */}
              </div>
            </div>
            <div className="basis-full md:basis-1/2 order-3 md:order-none">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={work}
                  alt=""
                  width="983"
                  height="654"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain scale-x-[-1]"
                />
              </div>
            </div>
          </div>

          <>
            <h3 className="mt-16 text-2xl py-12 font-bold tracking-tight text-gray-900">
              Technical Skills
            </h3>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="group flex flex-col justify-center rounded-lg border p-4 text-center transition duration-200 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none md:p-5"
                >
                  <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none">
                    <FontAwesomeIcon
                      icon={skill.icon}
                      className="flex-shrink-0 size-7 text-white"
                    />
                  </div>

                  <div className="mt-3">
                    <h4 className="text-sm sm:text-lg font-semibold text-gray-800">
                      {skill.name}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </>
        </div>
      </div>
    </div>
  );
}
