import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export default function createDeferredSection({ id, label, load, className }) {
  const DeferredContent = lazy(load);

  return function DeferredSection() {
    const sectionRef = useRef(null);
    const [isNearViewport, setIsNearViewport] = useState(false);
    const [isContentLoaded, setIsContentLoaded] = useState(false);
    const contentRef = useCallback((node) => {
      if (node) setIsContentLoaded(true);
    }, []);

    useEffect(() => {
      const section = sectionRef.current;
      if (!section) return;

      if (window.location.hash === `#${id}`) {
        section.scrollIntoView?.();
        setIsNearViewport(true);
        return;
      }

      if (!("IntersectionObserver" in window)) {
        setIsNearViewport(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsNearViewport(true);
            observer.disconnect();
          }
        },
        { rootMargin: "100px 0px" }
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, []);

    return (
      <section
        ref={sectionRef}
        id={id}
        aria-label={label}
        aria-busy={isNearViewport && !isContentLoaded}
        className={!isContentLoaded ? className : undefined}
      >
        {isNearViewport && (
          <Suspense fallback={<div className="min-h-32" aria-hidden="true" />}>
            <div ref={contentRef}>
              <DeferredContent />
            </div>
          </Suspense>
        )}
      </section>
    );
  };
}
