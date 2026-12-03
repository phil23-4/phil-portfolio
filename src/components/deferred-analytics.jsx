import { lazy, Suspense, useEffect, useState } from "react";

const AnalyticsScripts = lazy(() => import("./vercel-analytics"));

export default function DeferredAnalytics() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let timeoutId;
    let idleCallbackId;

    const loadWhenIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleCallbackId = window.requestIdleCallback(
          () => setIsReady(true),
          { timeout: 3000 }
        );
        return;
      }

      timeoutId = window.setTimeout(() => setIsReady(true), 2000);
    };

    if (document.readyState === "complete") {
      loadWhenIdle();
    } else {
      window.addEventListener("load", loadWhenIdle, { once: true });
    }

    return () => {
      window.removeEventListener("load", loadWhenIdle);
      if (
        idleCallbackId !== undefined &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleCallbackId);
      }
      window.clearTimeout(timeoutId);
    };
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <AnalyticsScripts />
    </Suspense>
  );
}
