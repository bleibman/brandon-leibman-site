import type { Profile } from "../data/profile";
import Photo from "./Photo";

export default function Header({ profile }: { profile: Profile }) {
  return (
    <header className="site-header">
      <Photo name={profile.name} initials={profile.initials} />
      <div className="site-header-text">
        <h1 className="site-name">{profile.name}</h1>
        <p className="site-headline">{profile.headline}</p>
      </div>
    </header>
  );
}
