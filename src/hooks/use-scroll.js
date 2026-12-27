import { useEffect, useState } from "react";

/** Distance from the top of the viewport treated as the "active" line. */
const OFFSET = 96;

/** Throttles a callback to one call per animation frame. */
function onNextFrame(callback) {
  let frame = 0;

  return {
    schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        callback();
      });
    },
    cancel() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}

/** Fraction (0–1) of the page scrolled so far. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const measure = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollable > 0 ? (window.scrollY || doc.scrollTop) / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, ratio)));
    };

    const tick = onNextFrame(measure);
    const handleScroll = () => tick.schedule();

    measure();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      tick.cancel();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return progress;
}

/** Id of the section currently sitting under the header. */
export function useScrollSpy(ids) {
  const key = ids.join("|");
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const targets = key ? key.split("|") : [];
    if (targets.length === 0) return undefined;

    const measure = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;

      if (window.innerHeight + scrollTop >= doc.scrollHeight - 2) {
        setActiveId(targets[targets.length - 1]);
        return;
      }

      let current = null;
      for (const id of targets) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= OFFSET) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const tick = onNextFrame(measure);
    const handleScroll = () => tick.schedule();

    measure();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      tick.cancel();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [key]);

  return activeId;
}
