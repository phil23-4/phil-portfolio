import { lazy, Suspense, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Bars3Icon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { Link } from "../../router";
import { navLinks } from "../../data/nav";
import { useScrollProgress, useScrollSpy } from "../../hooks/use-scroll";

const MobileMenu = lazy(() => import("./mobile-menu"));

// Only in-page section links take part in the scroll spy; page links such as
// /writing are filtered out.
const sectionIds = navLinks
  .filter((link) => link.href.startsWith("/#"))
  .map((link) => link.href.replace("/#", ""));

export default function Header({ variant = "home" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const progress = useScrollProgress();
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="display font-amsterdam text-lg leading-none"
          aria-label="Phillip Chapita, home"
        >
          Phillip Chapita
        </Link>

        <div className="flex items-center gap-2 sm:gap-6">
          {variant === "project" ? (
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span aria-hidden="true">&larr;</span> All projects
            </Link>
          ) : (
            <nav
              className="hidden items-center gap-8 md:flex"
              aria-label="Primary"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="nav-link"
                  aria-current={
                    activeId === link.href.replace("/#", "") ? "true" : undefined
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-1">
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              aria-pressed={isDarkMode}
              onClick={() => setIsDarkMode((isDark) => !isDark)}
            >
              {isDarkMode ? (
                <SunIcon className="size-5" aria-hidden="true" />
              ) : (
                <MoonIcon className="size-5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground md:hidden"
              onClick={() => setMobileMenuOpen(true)}
              onFocus={() => import("./mobile-menu")}
              onPointerEnter={() => import("./mobile-menu")}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-highlight"
          style={{
            transform: `scaleX(${progress})`,
            transition: "transform 120ms linear",
          }}
        />
      </div>

      {mobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenu onClose={() => setMobileMenuOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}

Header.propTypes = {
  variant: PropTypes.oneOf(["home", "project"]),
};
