import { skillGroups } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
import { SkillLink } from "../components/SkillLink";
import { Blocks, Code2, Database, Layers3, Wrench } from "lucide-react";

const categoryIcons = [Code2, Blocks, Database, Layers3, Wrench] as const;
export function Skills() {
  return (
    <section
      id="skills"
      className="section page-shell"
      aria-labelledby="skills-title"
    >
      <Reveal className="section-intro">
        <h2 id="skills-title">My toolkit</h2>
        <p>The tools I use across frontend and backend.</p>
      </Reveal>
      <Reveal>
        <dl className="skills-list">
          {skillGroups.map((group, index) => {
            const Icon = categoryIcons[index];
            return (
              <div key={group.name}>
                <dt>
                  {Icon && <Icon aria-hidden="true" />}
                  {group.name}
                </dt>
                <dd>
                  <ul className="skill-items">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <SkillLink name={skill} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </section>
  );
}
