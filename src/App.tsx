import profile from "./data/profile";
import Hero from "./components/Hero";
import Links from "./components/Links";
import {
  About,
  EducationList,
  ExperienceList,
  Projects,
  Skills,
} from "./components/Sections";

const YEAR = new Date().getFullYear();

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page">
        <Hero profile={profile} />
        <main id="main">
          <About paragraphs={profile.about} />
          <ExperienceList items={profile.experience} />
          <Projects items={profile.projects} />
          <Skills items={profile.skills} />
          <EducationList items={profile.education} />
        </main>
        <footer className="footer">
          <Links links={profile.links} />
          <p>
            © {YEAR} {profile.name}
          </p>
        </footer>
      </div>
    </>
  );
}
