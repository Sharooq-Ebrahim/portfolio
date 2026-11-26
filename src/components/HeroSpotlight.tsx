import { useEffect, useId, useRef } from "react";

/** A decorative grid revealed near the mouse, with no idle animation loop. */
export function HeroSpotlight() {
  const layer = useRef<HTMLDivElement>(null);
  const circle = useRef<SVGCircleElement>(null);
  const id = useId();

  useEffect(() => {
    const element = layer.current;
    const section = element?.closest("section");
    if (!element || !section) return;

    const enabled = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      element.dataset.active = "false";
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const x = Math.max(
          0,
          Math.min(bounds.width, event.clientX - bounds.left),
        );
        const y = Math.max(
          0,
          Math.min(bounds.height, event.clientY - bounds.top),
        );
        circle.current?.setAttribute("cx", String(x));
        circle.current?.setAttribute("cy", String(y));
        element.dataset.active = "true";
      });
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Tab") hide();
    };

    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", hide);
    section.addEventListener("pointercancel", hide);
    window.addEventListener("keydown", keydown);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", hide);
      section.removeEventListener("pointercancel", hide);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div
      ref={layer}
      className="hero-spotlight"
      data-active="false"
      aria-hidden="true"
    >
      <svg className="spotlight-grid" width="100%" height="100%" fill="none">
        <defs>
          <pattern
            id={id + "-base"}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path d="M36 0H0V36" stroke="#b5c2d6" strokeWidth="1" />
          </pattern>
          <pattern
            id={id + "-active"}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path d="M36 0H0V36" stroke="#f1a496" strokeWidth="1" />
          </pattern>
          <radialGradient id={id + "-fade"}>
            <stop offset="0" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask
            id={id + "-mask"}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
            style={{ maskType: "luminance" }}
          >
            <circle
              ref={circle}
              cx="0"
              cy="0"
              r="180"
              fill={`url(#${id}-fade)`}
            />
          </mask>
        </defs>
        <rect
          className="spotlight-grid-base"
          width="100%"
          height="100%"
          fill={`url(#${id}-base)`}
        />
        <g className="spotlight-grid-reveal" mask={`url(#${id}-mask)`}>
          <rect
            width="100%"
            height="100%"
            fill={`url(#${id}-active)`}
            opacity="0.4"
          />
        </g>
      </svg>
    </div>
  );
}
