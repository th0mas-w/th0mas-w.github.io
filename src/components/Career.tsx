import { career } from "../data/content";

export default function Career() {
  return (
    <section id="career" className="section">
      <h2 className="section-title">Career</h2>
      <div className="timeline">
        {career.map((entry) => (
          <article key={entry.id} className="timeline-item card">
            <div className="timeline-header">
              <div>
                <h3 className="card-title">{entry.role}</h3>
                <p className="timeline-company">
                  {entry.company} &bull; {entry.location}
                </p>
              </div>
              <span className="timeline-period">{entry.period}</span>
            </div>
            <ul className="timeline-highlights">
              {entry.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
