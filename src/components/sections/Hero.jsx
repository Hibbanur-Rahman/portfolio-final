import { Download, Github, Instagram, Linkedin, MapPin } from "lucide-react";
import { SiX } from "react-icons/si";
import { Link } from "react-router-dom";
import portrait from "@/assets/images/hibban_photo.jpg";
import resume from "@/assets/files/Resume.pdf";

export default function Hero() {
  return (
    <section id="about" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Hi, I’m Hibbanur Rahman</p>
        <h1 id="hero-title">Software for<br /> the <em>real world.</em></h1>
        <p className="hero-description">I’m a full-stack engineer building web, mobile, and desktop software, from online storefronts to the systems that keep warehouses moving.</p>
        <div className="action-row">
          <Link className="site-button primary" to="/projects">Explore projects</Link>
          <a className="site-button" href={resume} download="Hibbanur-Rahman-Resume.pdf"><Download size={16} /> Résumé</a>
        </div>
        <div className="hero-meta">
          <a href="https://github.com/Hibbanur-Rahman"><Github size={17} /> GitHub</a>
          <a href="https://www.linkedin.com/in/hibbanur-rahman/"><Linkedin size={17} /> LinkedIn</a>
          <a href="https://x.com/hibbanur_rahman"><SiX size={17} aria-hidden="true" /> Twitter / X</a>
          <a href="https://www.instagram.com/hibbanur_rahman/"><Instagram size={17} aria-hidden="true" /> Instagram</a>
        </div>
      </div>
      <figure className="portrait-frame">
        <div className="portrait-mat">
          <img src={portrait} alt="Hibbanur Rahman" width="1147" height="1065" fetchPriority="high" />
        </div>
        <figcaption className="portrait-caption">
          <div><strong>Software Engineer</strong><span>Alt-Switch Software Services</span></div>
          <span className="portrait-location"><MapPin size={15} /> Hyderabad, India</span>
        </figcaption>
      </figure>
    </section>
  );
}
