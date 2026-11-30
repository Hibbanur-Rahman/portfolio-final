import { Download, Github, Linkedin, MapPin } from "lucide-react";
import portrait from "@/assets/images/hibban_photo.jpg";
import resume from "@/assets/files/Resume.pdf";

export default function Hero() {
  return (
    <section id="about" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Software Engineer <span aria-hidden="true">/</span> Full Stack Developer</p>
        <h1 id="hero-title">Hibbanur<br /><span>Rahman.</span></h1>
        <p className="hero-description">I build web, mobile, and desktop applications, from e-commerce storefronts to the tools teams use to manage inventory and logistics.</p>
        <div className="action-row">
          <a className="site-button primary" href="#projects">Explore my work</a>
          <a className="site-button" href={resume} download="Hibbanur-Rahman-Resume.pdf"><Download size={16} /> Resume</a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={16} /> Hyderabad, India</span>
          <a href="https://github.com/Hibbanur-Rahman" aria-label="GitHub"><Github size={19} /></a>
          <a href="https://www.linkedin.com/in/hibbanur-rahman/" aria-label="LinkedIn"><Linkedin size={19} /></a>
        </div>
      </div>
      <div className="portrait-frame">
        <div className="portrait-mat">
          <img src={portrait} alt="Portrait of Hibbanur Rahman" width="1147" height="1065" fetchPriority="high" />
        </div>
        <div className="portrait-caption">
          <span className="caption-dot" aria-hidden="true" />
          <span>Software Engineer at <strong>Alt-Switch</strong></span>
        </div>
      </div>
    </section>
  );
}
