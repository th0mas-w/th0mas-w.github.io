import { education } from "../data/content";

export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <div className="timeline">
        {education.map((entry) => (
          <article key={entry.id} className="timeline-item card">
            <div className="timeline-header">
              <div>
                <h3 className="card-title">{entry.degree}</h3>
                <p className="timeline-company">{entry.institution}</p>
                {entry.grade && (
                  <span className="tag tag-accent">{entry.grade}</span>
                )}
              </div>
              <span className="timeline-period">{entry.period}</span>
            </div>
            <ul className="timeline-highlights">
              {entry.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
