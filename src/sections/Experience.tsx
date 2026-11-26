import { experiences } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
export function Experience() {
  return (
    <section
      id="experience"
      className="section page-shell"
      aria-labelledby="experience-title"
    >
      <Reveal className="section-intro">
        <h2 id="experience-title">Experience</h2>
      </Reveal>
      <div className="experience-list">
        {experiences.map((job) => (
          <article key={job.company} className="experience-row">
            <p className="experience-date">{job.period}</p>
            <div>
              <h3>{job.company}</h3>
              <p className="job-role">
                {job.role} · {job.discipline}
              </p>
              <p>{job.summary}</p>
              <ul>
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
