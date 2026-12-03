export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div className="stack">
          <img
            className="about-photo"
            src="/assets/about-portrait.jpg"
            alt="Portrait of Abdulrahim Dachi"
            width="684"
            height="912"
            loading="lazy"
          />
          <h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(2.1rem,4.4vw,3.4rem)", marginBottom: 28, maxWidth: "12ch" }}>
            About me
          </h2>
          <p>
            I am Abdulrahim Dachi, a developer based in Zanzibar, Tanzania. My academic background is in Information
            Technology and Accounting at the State University of Zanzibar.
          </p>
          <p>
            My approach combines technical development with business understanding. I build practical digital solutions
            for tourism and travel, hospitality management, e-commerce, business operations, booking and reservation
            systems, food ordering and delivery, and enterprise management systems.
          </p>
        </div>
        <div>
          <p className="quote">
            “Great software begins with understanding the problem. The best solutions combine thoughtful engineering,
            business intelligence, and excellent user experience.”
          </p>
          <ul className="focus-list">
            {["Tourism and travel", "Business operations", "E-commerce", "Food ordering and delivery"].map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
