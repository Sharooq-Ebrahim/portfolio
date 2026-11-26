import { profile } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
import { HeroSpotlight } from "../components/HeroSpotlight";

export function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <HeroSpotlight />
      <div className="hero page-shell">
        <Reveal className="hero-copy">
          <p className="intro-label">Full-Stack Software Engineer</p>
          <p className="hero-greeting">Hello, I’m</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-lead">
            {profile.headline[0]}
            <br />
            <span className="hero-lead-accent">{profile.headline[1]}</span>
          </p>
          <p className="hero-description">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button" href="#projects">
              Explore my projects
            </a>
            <a className="text-link" href={profile.resume} download>
              Download resume
            </a>
          </div>
        </Reveal>
        <div className="hero-foot">
          <p>
            Kochi, India <span aria-hidden="true">/</span> Go, React &
            TypeScript
          </p>
          <div>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
