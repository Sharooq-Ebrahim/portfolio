import { credentials, profile } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
export function About() {
  return (
    <section
      id="about"
      className="section page-shell about-section"
      aria-labelledby="about-title"
    >
      <Reveal>
        <h2 id="about-title">A little about me</h2>
      </Reveal>
      <Reveal className="about-copy">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="credentials">
          {credentials.map((item) => (
            <div key={item.type}>
              <span>{item.type}</span>
              <h3>
                {item.title}
                {item.suffix === "B.Tech" ? " (B.Tech)" : ""}
              </h3>
              <p>
                {item.detail} · {item.date}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
