import { CONTACT } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  const icon = (name) => `https://cdn.jsdelivr.net/npm/simple-icons@11.0.0/icons/${name}.svg`;
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <p className="name">Abdulrahim Dachi</p>
          <p style={{ marginTop: 6, fontSize: ".92rem" }}>Full-Stack Developer | Software Engineer | Digital Systems Builder</p>
        </div>
        <nav aria-label="Social" className="social-row">
          <a href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src={icon("whatsapp")} alt="" /></a>
          <a href={`mailto:${CONTACT.email}`} aria-label="Email"><img src={icon("gmail")} alt="" /></a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src={icon("instagram")} alt="" /></a>
          <a href={CONTACT.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src={icon("github")} alt="" /></a>
        </nav>
        <p className="closing">
          &copy; {year} Abdulrahim Dachi. <em>Designed with purpose. Built with precision.</em>
        </p>
      </div>
    </footer>
  );
}
