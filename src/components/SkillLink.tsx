import type { CSSProperties } from "react";
import {
  Braces,
  Cable,
  GitFork,
  KeyRound,
  Layers3,
  Network,
} from "lucide-react";
import { skillVisuals } from "../data/skillVisuals";
import type { SkillName, SkillSymbol } from "../data/skillVisuals";

const symbols = {
  rpc: Cable,
  api: Braces,
  concurrency: GitFork,
  microservices: Network,
  architecture: Layers3,
  oauth: KeyRound,
} satisfies Record<SkillSymbol, typeof Cable>;

export function SkillLink({ name }: { name: SkillName }) {
  const visual = skillVisuals[name];
  const logo = "logo" in visual ? visual.logo : undefined;
  const Symbol = "symbol" in visual ? symbols[visual.symbol] : undefined;
  const style = {
    "--skill-color": visual.color,
    ...(logo ? { "--skill-logo": `url("/skills/${logo}.svg")` } : {}),
  } as CSSProperties;

  return (
    <a
      className="skill-link"
      href={visual.url}
      style={style}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name + " resources (opens in a new tab)"}
    >
      <span
        className={logo ? "skill-mark skill-brand" : "skill-mark"}
        data-logo={logo}
        aria-hidden="true"
      >
        {Symbol && <Symbol size={20} strokeWidth={1.6} />}
      </span>
      <span>{name}</span>
    </a>
  );
}
