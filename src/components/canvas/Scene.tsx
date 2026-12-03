import { Component, type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

let webglAvailable: boolean | undefined;

function supportsWebGL() {
  if (webglAvailable === undefined) {
    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
      webglAvailable = Boolean(context);
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglAvailable = false;
    }
  }
  return webglAvailable;
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Scene({ children, fallback, decorative = false }: {
  children: ReactNode;
  fallback: ReactNode;
  decorative?: boolean;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = container.current;
    if (!element || reducedMotion || !supportsWebGL()) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={container} className={`absolute inset-0 ${decorative ? "pointer-events-none" : ""}`} aria-hidden="true">
      {visible && !reducedMotion ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>{children}</Suspense>
        </SceneBoundary>
      ) : fallback}
    </div>
  );
}
