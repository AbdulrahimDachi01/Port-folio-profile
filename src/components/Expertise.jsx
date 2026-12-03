import TechIcon from "./TechIcon";
import { LANGUAGES, FRONTEND, BACKEND, DATABASES, PRACTICE } from "../data/content";

export default function Expertise() {
  return (
    <section id="expertise">
      <div className="wrap">
        <div className="section-head">
          <h2>Tools I build with</h2>
          <p>
            Frontend, backend, and data, organised around how systems actually get built: interfaces people use,
            services that enforce the rules, and databases that keep the record.
          </p>
        </div>

        <div className="stack-groups">
          <div className="group">
            <h3>Languages &amp; web</h3>
            <div className="icons">
              {LANGUAGES.map((t) => <TechIcon key={t.name} name={t.name} icon={t.icon} />)}
            </div>
          </div>
          <div className="group">
            <h3>Frontend</h3>
            <div className="icons">
              {FRONTEND.map((t) => <TechIcon key={t.name} name={t.name} icon={t.icon} />)}
            </div>
          </div>
          <div className="group">
            <h3>Backend</h3>
            <div className="icons">
              {BACKEND.map((t) => <TechIcon key={t.name} name={t.name} icon={t.icon} />)}
            </div>
          </div>
          <div className="group">
            <h3>Databases</h3>
            <div className="icons">
              {DATABASES.map((t) => <TechIcon key={t.name} name={t.name} icon={t.icon} />)}
            </div>
          </div>
        </div>

        <div className="group" style={{ marginTop: 16 }}>
          <h3>Engineering practice</h3>
          <div className="capabilities">
            {PRACTICE.map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
