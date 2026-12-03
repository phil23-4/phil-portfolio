import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";
import Header from "./components/nav/header";
import Hero from "./components/hero";
import createDeferredSection from "./components/deferred-section";
import Footer from "./components/nav/footer";

const AboutSection = createDeferredSection({
  id: "about",
  label: "About",
  className: "min-h-[3200px] md:min-h-[2200px]",
  load: () => import("./components/about"),
});
const ProjectsSection = createDeferredSection({
  id: "projects",
  label: "Projects",
  className: "min-h-[1000px] md:min-h-[1100px]",
  load: () => import("./components/projects"),
});
const ContactSection = createDeferredSection({
  id: "contact",
  label: "Contact",
  className: "min-h-[900px] md:min-h-[750px]",
  load: () => import("./components/contact"),
});

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default App;
