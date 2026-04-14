import { bio } from "../data/content";

export default function Bio() {
  return (
    <section id="about" className="section bio-section">
      <div className="bio-hero">
        <div className="bio-avatar" aria-hidden="true">
          {bio.name.charAt(0)}
        </div>
        <div className="bio-text">
          <h1>{bio.name}</h1>
          <p className="bio-title">{bio.title}</p>
          <p className="bio-summary">{bio.summary}</p>
          <div className="bio-links">
            <a
              href={bio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              GitHub
            </a>
            <a href={`mailto:${bio.email}`} className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
