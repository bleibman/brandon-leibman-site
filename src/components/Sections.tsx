import type { Education, Experience, Project } from "../data/profile";
import Section from "./Section";

export function About({ paragraphs }: { paragraphs: string[] }) {
  return (
    <Section id="about" title="About">
      <div className="about">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline" role="list">
        {items.map((job) => (
          <li key={`${job.company}-${job.title}-${job.start}`} className="timeline-item">
            <div className="timeline-head">
              <h3>
                {job.title} <span className="at">· {job.company}</span>
              </h3>
              <p className="meta">
                {job.start} – {job.end} · {job.location}
              </p>
            </div>
            {job.bullets.length > 0 && (
              <ul className="bullets" role="list">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects({ items }: { items: Project[] }) {
  return (
    <Section id="projects" title="Projects">
      <div className="cards">
        {items.map((p) => (
          <article key={p.name} className="card">
            <h3>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {p.name} ↗
                </a>
              ) : (
                p.name
              )}
            </h3>
            <p>{p.description}</p>
            <ul className="tags" role="list" aria-label="Technologies">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Skills({ items }: { items: string[] }) {
  return (
    <Section id="skills" title="Skills">
      <ul className="chips" role="list">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Section>
  );
}

export function EducationList({ items }: { items: Education[] }) {
  return (
    <Section id="education" title="Education">
      <ul className="education" role="list">
        {items.map((e) => (
          <li key={e.school}>
            <h3>{e.school}</h3>
            <p className="meta">
              {e.degree}
              {e.dates && ` · ${e.dates}`}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
