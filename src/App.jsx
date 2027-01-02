import { lazy, Suspense } from "react";
import Header from "./components/nav/header";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Testimonial from "./components/testimonial";
import Experience from "./components/experience";
import Education from "./components/education";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/nav/footer";
import DeferredAnalytics from "./components/deferred-analytics";
import WritingPage from "./components/writing-page";
import ResumePage from "./components/resume-page";
import { RouterProvider } from "./router";
import { useRouter } from "./router/context";
import { getProject } from "./data/projects";
import { getPost } from "./data/posts";
import { getTestimonial } from "./data/testimonials";
import {
  HOME_META,
  POST_META,
  PROJECT_META,
  RESUME_META,
  SITE_URL,
  WRITING_META,
  getProjectSchema,
} from "./data/route-meta";
import { useDocumentMeta } from "./hooks/use-document-meta";

const ProjectPage = lazy(() => import("./components/project-page"));
const PostPage = lazy(() => import("./components/post-page"));

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Testimonial />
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
  const { path: rawPath } = useRouter();

  /*
   * Exact-match routes ("/writing", "/resume") would otherwise 404 when loaded
   * with a trailing slash. Trim it once here rather than in every comparison.
   */
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;

  const projectMatch = path.match(/^\/projects\/([^/]+)\/?$/);
  const postMatch = path.match(/^\/writing\/([^/]+)\/?$/);
  const project = projectMatch ? getProject(projectMatch[1]) : null;
  const post = postMatch ? getPost(postMatch[1]) : null;

  const staticMeta = {
    "/": HOME_META,
    "/writing": WRITING_META,
    "/resume": RESUME_META,
  };

  const meta = project
    ? PROJECT_META[project.slug]
    : post
      ? POST_META[post.slug]
      : (staticMeta[path] ?? null);

  const pageUrl = project
    ? `${SITE_URL}/projects/${project.slug}`
    : post
      ? `${SITE_URL}/writing/${post.slug}`
      : `${SITE_URL}${path}`;

  const schema = meta?.schemaType
    ? getProjectSchema(
        meta,
        pageUrl,
        project
          ? new URL(project.image, window.location.origin).href
          : `${SITE_URL}/preview.webp`
      )
    : null;

  useDocumentMeta({
    title: meta?.title,
    description: meta?.description,
    url: pageUrl,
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
            <ProjectPage
              project={project}
              testimonial={getTestimonial(project.slug)}
            />
          </Suspense>
        </main>
        <Footer />
      </>
    );
  }

  if (path === "/writing") {
    return (
      <>
        <Header variant="home" />
        <main id="main-content">
          <WritingPage />
        </main>
        <Footer />
      </>
    );
  }

  if (post) {
    return (
      <>
        <Header variant="home" />
        <main id="main-content">
          <Suspense fallback={null}>
            <PostPage post={post} />
          </Suspense>
        </main>
        <Footer />
      </>
    );
  }

  if (path === "/resume") {
    return (
      <>
        <Header variant="home" />
        <main id="main-content">
          <ResumePage />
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
