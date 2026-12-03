import { JOURNEY } from "../data/content";

export default function Journey() {
  return (
    <section id="journey">
      <div className="wrap">
        <div className="section-head">
          <h2>Development journey</h2>
          <p>Academic training in information technology and accounting, followed by hands-on work building systems for real businesses.</p>
        </div>
        <div className="timeline">
          {JOURNEY.map((j) => (
            <div key={j.title} className={`entry${j.gold ? " gold" : ""}`}>
              <span className="node" aria-hidden="true"></span>
              <div>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
