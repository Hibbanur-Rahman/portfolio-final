import { Github, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { SiX } from "react-icons/si";

const email = "hibbanrahmanhyt@gmail.com";

export default function Contact() {
  function composeEmail(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = `${fields.get("message")}\n\nFrom ${fields.get("name")} (${fields.get("email")})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(fields.get("subject"))}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="contact-panel" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <p className="muted">Have a project in mind or a role you’d like to discuss?</p>
        <div className="contact-links">
          <a href={`mailto:${email}`}><Mail size={17} /> {email}</a>
          <a href="tel:+919973152523"><Phone size={17} /> +91 99731 52523</a>
          <a href="https://www.linkedin.com/in/hibbanur-rahman/"><Linkedin size={17} /> LinkedIn</a>
          <a href="https://github.com/Hibbanur-Rahman"><Github size={17} /> GitHub</a>
          <a href="https://x.com/hibbanur_rahman"><SiX size={17} aria-hidden="true" /> Twitter / X</a>
          <a href="https://www.instagram.com/hibbanur_rahman/"><Instagram size={17} aria-hidden="true" /> Instagram</a>
        </div>
      </div>
      <form className="contact-form" onSubmit={composeEmail}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Subject<input name="subject" required /></label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <button type="submit" className="site-button primary"><Mail size={16} /> Open email draft</button>
      </form>
    </section>
  );
}
