import { useState } from "react";
import { PROJECTS } from "../data/content";

function Screenshot({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  const textPanel = (
    <div className="preview-body">
      <p className="big">
        {project.title}
        <small>{project.meta.split("|")[0].trim()}</small>
      </p>
    </div>
  );

  if (!project.screenshot && !project.liveUrl) return textPanel;

  if (project.screenshot && !imageFailed) {
    return (
      <div className="shot">
        <img
          src={project.screenshot}
          alt={`Homepage of ${project.title}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  if (project.liveUrl) {
    return (
      <div className="shot">
        <iframe src={project.liveUrl} title={`${project.title} homepage`} loading="lazy" />
      </div>
    );
  }

  return textPanel;
}

function ProjectCard({ project }) {
  const preview = (
    <div className="preview" role="img" aria-label={`Preview of ${project.title}`}>
      <div className="preview-bar">
        <i></i><i></i><i></i>
        <span>{project.liveLabel || project.key}</span>
      </div>
      <Screenshot project={project} />
    </div>
  );

  const info = (
    <div>
      <p className="meta">{project.meta}</p>
      <h3>{project.title}</h3>
      <p className="desc">{project.description}</p>
      {project.points && (
        <ul className="points">
          {project.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
      {project.liveUrl && (
        <div className="links">
          <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Visit live website
          </a>
        </div>
      )}
    </div>
  );

  return (
    <article className={`project${project.flip ? " flip" : ""}`}>
      {preview}
      {info}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <h2>Selected work</h2>
          <p>Software built as working products. Each one started from a business problem: how people book, buy, reserve, and manage.</p>
        </div>
        {PROJECTS.map((p) => <ProjectCard key={p.key} project={p} />)}
      </div>
    </section>
  );
}
