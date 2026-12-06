import type { Profile } from "../data/profile";
import Links from "./Links";
import Photo from "./Photo";
import Terminal from "./Terminal";

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <header className="hero">
      <div className="hero-text">
        <Photo name={profile.name} initials={profile.initials} />
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-location">{profile.location}</p>
        <Links links={profile.links} />
      </div>
      <Terminal lines={profile.terminalLines} />
    </header>
  );
}
