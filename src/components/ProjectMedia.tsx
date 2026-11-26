import { useState } from "react";
import { ImagePreview } from "./ImagePreview";
import { SmurlVisual } from "./ProjectVisuals";
import { smurlPreview } from "../data/portfolio";

export function ProjectMedia() {
  const [view, setView] = useState<"interface" | "architecture">("interface");
  return (
    <div className="project-media">
      <div
        className="media-switcher"
        role="group"
        aria-label="Smurl preview view"
      >
        <button
          type="button"
          aria-pressed={view === "interface"}
          onClick={() => setView("interface")}
        >
          Interface
        </button>
        <button
          type="button"
          aria-pressed={view === "architecture"}
          onClick={() => setView("architecture")}
        >
          Architecture
        </button>
        <span className="mono">SMURL / 01</span>
      </div>
      <div className="media-panel">
        {view === "interface" ? (
          <ImagePreview image={smurlPreview} name="Smurl" />
        ) : (
          <SmurlVisual />
        )}
      </div>
      <p className="media-context">
        A React interface for creating, searching, and managing short links.
        Switch to the architecture view to follow the Go redirect and analytics
        paths.
      </p>
    </div>
  );
}
