import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { RouterContext, useRouter } from "./context";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isExternal(to) {
  return /^[a-z][a-z0-9+.-]*:/i.test(to) || to.startsWith("//");
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [path]);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const samePage = url.pathname === window.location.pathname;

    if (samePage && url.hash) {
      window.history.pushState(null, "", url.hash);
      document.querySelector(url.hash)?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      return;
    }

    if (samePage) {
      window.history.pushState(null, "", url.pathname + url.search);
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      return;
    }

    window.history.pushState(null, "", url.pathname + url.search + url.hash);
    setPath(url.pathname);
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

RouterProvider.propTypes = {
  children: PropTypes.node,
};

export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  function handleClick(event) {
    onClick?.(event);

    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (isExternal(to)) return;

    event.preventDefault();
    navigate(to);
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

Link.propTypes = {
  to: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  children: PropTypes.node,
};
