import { lazy, Suspense } from "react";
import Header from "./components/nav/header";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Education from "./components/education";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/nav/footer";
import DeferredAnalytics from "./components/deferred-analytics";
import { RouterProvider } from "./router";
import { useRouter } from "./router/context";
import { getProject } from "./data/projects";
import {
  HOME_META,
  PROJECT_META,
  SITE_URL,
  getProjectSchema,
} from "./data/route-meta";
import { useDocumentMeta } from "./hooks/use-document-meta";

const ProjectPage = lazy(() => import("./components/project-page"));

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </>
  );
}

function NotFoundPage() {
  return (
    <div className="shell py-24 sm:py-32">
      <p className="label">404</p>
      <h1 className="display mt-6 text-4xl sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-6 text-muted-foreground">
        The page you are looking for has moved or no longer exists.
      </p>
    </div>
  );
}

function Routes() {
  const { path } = useRouter();

  const projectMatch = path.match(/^\/projects\/([^/]+)\/?$/);
  const project = projectMatch ? getProject(projectMatch[1]) : null;
  const meta = path === "/" ? HOME_META : project ? PROJECT_META[project.slug] : null;
  const schema = project
    ? getProjectSchema(
        meta,
        `${SITE_URL}/projects/${project.slug}`,
        new URL(project.image, window.location.origin).href
      )
    : null;

  useDocumentMeta({
    title: meta?.title,
    description: meta?.description,
    url: project ? `${SITE_URL}/projects/${project.slug}` : `${SITE_URL}${path}`,
    schema,
  });

  if (path === "/") {
    return (
      <>
        <Header variant="home" />
        <main id="main-content">
          <HomePage />
        </main>
        <Footer />
      </>
    );
  }

  if (project) {
    return (
      <>
        <Header variant="project" />
        <main id="main-content">
          <Suspense fallback={null}>
            <ProjectPage project={project} />
          </Suspense>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header variant="home" />
      <main id="main-content">
        <NotFoundPage />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-50 rounded-md bg-background px-4 py-3 text-foreground shadow focus:not-sr-only"
      >
        Skip to main content
      </a>
      <RouterProvider>
        <Routes />
        <DeferredAnalytics />
      </RouterProvider>
    </>
  );
}

export default App;
