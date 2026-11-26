import { useLayoutEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const show = () => {
      element.dataset.reveal = "visible";
      observer?.disconnect();
    };
    if (preference.matches || !("IntersectionObserver" in window)) {
      show();
      return;
    }
    // Keep first-screen content visible for immediate reading and fast LCP.
    if (element.getBoundingClientRect().top < window.innerHeight) {
      element.dataset.reveal = "intro";
    } else {
      element.dataset.reveal = "pending";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) show();
        },
        { threshold: 0.06 },
      );
      observer.observe(element);
    }
    const onPreferenceChange = () => {
      if (preference.matches) show();
    };
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={"reveal " + className}
      style={{ "--reveal-delay": delay + "s" } as CSSProperties}
    >
      {children}
    </div>
  );
}
