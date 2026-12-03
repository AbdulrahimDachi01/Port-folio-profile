export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <p className="status rise">
            <span className="dot" aria-hidden="true"></span>Available for selected projects
          </p>
          <h1 className="rise d1">Engineering digital solutions for real-world business.</h1>
          <p className="role rise d2">Abdulrahim Dachi, Full-Stack Developer | Software Engineer | Digital Systems Builder</p>
          <p className="lead rise d2">
            I design and develop modern web applications, business management systems, and digital platforms that
            transform complex workflows into practical, scalable solutions.
          </p>
          <div className="hero-actions rise d3">
            <a href="#projects" className="btn btn-primary">Explore My Work</a>
            <a href="#contact" className="btn btn-ghost">Let's Work Together</a>
          </div>
        </div>

        <figure className="rise d4" aria-label="Diagram of a typical digital system">
          <svg className="diagram" viewBox="0 0 440 420" role="img" aria-labelledby="diag-title">
            <title id="diag-title">Digital system architecture: client, API, business logic and database</title>
            <path className="edge" d="M220 92 V130" />
            <path className="edge" d="M220 210 V240" />
            <path className="edge" d="M220 320 V350" />
            <path className="flow dash-flow" d="M220 92 V130" />
            <path className="flow dash-flow" d="M220 210 V240" />
            <path className="flow dash-flow" d="M220 320 V350" />

            <rect className="node" x="130" y="30" width="180" height="62" rx="12" />
            <text x="220" y="58" textAnchor="middle">Users &amp; Clients</text>
            <text className="sub" x="220" y="77" textAnchor="middle">Browser, mobile</text>

            <rect className="node-hi" x="110" y="130" width="220" height="80" rx="12" />
            <text x="220" y="162" textAnchor="middle">Application Layer</text>
            <text className="sub" x="220" y="185" textAnchor="middle">Routes, auth, business rules</text>

            <rect className="node" x="130" y="240" width="180" height="80" rx="12" />
            <text x="220" y="272" textAnchor="middle">REST API</text>
            <text className="sub" x="220" y="295" textAnchor="middle">Validated, versioned</text>

            <rect className="node" x="130" y="350" width="180" height="56" rx="12" />
            <text x="220" y="384" textAnchor="middle">Database</text>
          </svg>
        </figure>
      </div>
    </section>
  );
}
