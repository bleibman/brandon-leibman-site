import { useEffect, useRef, type MouseEvent } from "react";
import profile from "./data/profile";
import Header from "./components/Header";
import Links from "./components/Links";
import Panel from "./components/Panel";
import TabNav from "./components/TabNav";
import { EducationList, ExperienceList, Home, Projects, Skills } from "./components/Sections";
import { hashForTab, headingId, tabFromHash, type TabId } from "./lib/tabs";
import { useHashTab } from "./lib/useHashTab";

const YEAR = new Date().getFullYear();

/** Remember the scroll position in the current history entry. */
function saveScroll() {
  window.history.replaceState({ ...window.history.state, scrollY: window.scrollY }, "");
}

function savedScroll(): number {
  const y: unknown = window.history.state?.scrollY;
  return typeof y === "number" ? y : 0;
}

// The skip link must not change the hash, or it would switch tabs.
function skipToContent(event: MouseEvent) {
  event.preventDefault();
  document.getElementById("main")?.focus();
}

export default function App() {
  const tab = useHashTab();
  const navRef = useRef<HTMLElement>(null);
  const previousTab = useRef(tab);
  // Set when a visitor opens a tab (link or `cd`): that tab starts at the top.
  // Back/Forward never set it: they return to where the visitor was on that tab.
  const scrollTopOnChange = useRef(false);

  // We restore scroll ourselves, saving the position in each history entry: the
  // browser's own restore runs before the new panel is shown, when the page may be
  // too short to reach the old position.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      // Debounced: browsers rate-limit replaceState.
      timer = window.setTimeout(() => {
        // Mid-switch (URL already shows the new tab), the browser may clamp the scroll
        // to the new, shorter panel; don't save that.
        if (tabFromHash(window.location.hash) !== previousTab.current) return;
        saveScroll();
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.history.scrollRestoration = "auto";
    };
  }, []);

  // Called just before a tab link's navigation. Save where we are (so Back returns
  // here); the new tab is scrolled to the top after the switch, once it's visible.
  function willOpen(next: TabId) {
    if (next === tab) {
      window.scrollTo(0, 0);
      return;
    }
    saveScroll();
    scrollTopOnChange.current = true;
  }

  // From the terminal: `cd` to the tab you're already on does nothing, like `cd .`.
  function openTab(next: TabId) {
    if (next === tab) return;
    saveScroll();
    scrollTopOnChange.current = true;
    window.location.hash = hashForTab(next);
  }

  // On tab change: opened tabs start at the top, Back/Forward return to the saved
  // position. If focus would be lost (e.g. the terminal that ran `cd` is now hidden),
  // move it to the new tab's heading; focus on a clicked tab link stays put.
  useEffect(() => {
    if (previousTab.current === tab) return;
    previousTab.current = tab;
    const opened = scrollTopOnChange.current;
    scrollTopOnChange.current = false;
    window.scrollTo(0, opened ? 0 : savedScroll());
    if (!navRef.current?.contains(document.activeElement)) {
      document.getElementById(headingId(tab))?.focus({ preventScroll: true });
    }
  }, [tab]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToContent}>
        Skip to content
      </a>
      <div className="page">
        <Header profile={profile} />
        <TabNav active={tab} navRef={navRef} onOpen={willOpen} />
        <main id="main" tabIndex={-1}>
          <Panel tab="home" title="About" active={tab === "home"}>
            <Home profile={profile} onNavigate={openTab} active={tab === "home"} />
          </Panel>
          <Panel tab="experience" title="Experience" active={tab === "experience"}>
            <ExperienceList items={profile.experience} />
          </Panel>
          <Panel tab="projects" title="Projects" active={tab === "projects"}>
            <Projects items={profile.projects} />
          </Panel>
          <Panel tab="skills" title="Skills" active={tab === "skills"}>
            <Skills groups={profile.skills} />
          </Panel>
          <Panel tab="education" title="Education" active={tab === "education"}>
            <EducationList items={profile.education} />
          </Panel>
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
