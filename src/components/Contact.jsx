import { CONTACT } from "../data/content";

function ContactRow({ icon, label, value, href, external = true }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="ico">
        <img src={`https://cdn.jsdelivr.net/npm/simple-icons@11.0.0/icons/${icon}.svg`} alt="" />
      </span>
      <span className="k">{label}</span>
      <span className="v">{value}</span>
    </a>
  );
}

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.name.value.trim();
    const contact = form.elements.contact.value.trim();
    const message = form.elements.message.value.trim();
    const lines = [
      "Hello Abdulrahim, I found your portfolio.",
      "",
      `Name: ${name}`,
      contact ? `Contact: ${contact}` : null,
      "",
      `Message: ${message}`,
    ].filter((l) => l !== null);
    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2 className="contact-title">Let's build something meaningful.</h2>
          <p>
            Have a business idea, a digital product, or a system that needs to be built? Let's discuss how technology can
            turn your vision into a practical solution.
          </p>
          <div className="contact-list" style={{ marginTop: 36 }}>
            <ContactRow icon="whatsapp" label="WhatsApp" value={CONTACT.whatsappDisplay} href={`https://wa.me/${CONTACT.whatsappNumber}`} />
            <ContactRow icon="gmail" label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} external={false} />
            <ContactRow icon="instagram" label="Instagram" value={CONTACT.instagramHandle} href={CONTACT.instagramUrl} />
            <ContactRow icon="github" label="GitHub" value={CONTACT.githubDisplay} href={CONTACT.githubUrl} />
          </div>
        </div>

        <form className="enquiry" onSubmit={handleSubmit}>
          <label className="field">
            <span>Full name</span>
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" />
          </label>
          <label className="field">
            <span>Phone or email</span>
            <input name="contact" type="text" autoComplete="email" placeholder="How should I reach you?" />
          </label>
          <label className="field">
            <span>Project details</span>
            <textarea name="message" rows={5} required placeholder="Tell me about your project, goals, and timeline." />
          </label>
          <button type="submit" className="btn btn-primary">Send via WhatsApp</button>
          <p className="form-note">Submitting opens WhatsApp with your message ready to send.</p>
        </form>
      </div>
    </section>
  );
}
