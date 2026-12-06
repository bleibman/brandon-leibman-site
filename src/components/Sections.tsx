import type { Education, Experience, Profile, Project, SkillGroup } from "../data/profile";
import { COMMANDS } from "../lib/commands";
import type { TabId } from "../lib/tabs";
import Links from "./Links";
import Terminal from "./Terminal";

export function Home({
  profile,
  onNavigate,
  active,
}: {
  profile: Profile;
  onNavigate: (tab: TabId) => void;
  active: boolean;
}) {
  return (
    <div className="home">
      <div className="about">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="meta">{profile.location}</p>
        <Links links={profile.links} />
      </div>
      <div className="terminal-column">
        <Terminal profile={profile} onNavigate={onNavigate} visible={active} />
        <div className="command-list">
          <p id="command-list-label" className="meta">
            Try these in the terminal (click one to select it, then copy):
          </p>
          <ul role="list" aria-labelledby="command-list-label">
            {COMMANDS.map((c) => (
              <li key={c.example}>
                <code title={c.description}>{c.example}</code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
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
  );
}

export function Projects({ items }: { items: Project[] }) {
  return (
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
  );
}

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="skill-groups">
      {groups.map((g) => (
        <div key={g.group} className="skill-group">
          <h3>{g.group}</h3>
          <ul className="chips" role="list">
            {g.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function EducationList({ items }: { items: Education[] }) {
  return (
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
  );
}
