import { useRef, useState } from "react";
import { Github, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { SiX } from "react-icons/si";

const email = "hibbanrahmanhyt@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const submitting = useRef(false);

  async function sendMessage(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (!response.ok || result.status !== "success") throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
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
      <form className="contact-form" onSubmit={sendMessage} method="post">
        <fieldset disabled={status === "sending"} style={{ display: "contents" }}>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="4" required /></label>
          <button type="submit" className="site-button primary"><Mail size={16} /> {status === "sending" ? "Sending…" : "Send message"}</button>
        </fieldset>
        <div role="status">
          {status === "sent" && "Your message was sent."}
          {status === "error" && "Your message could not be confirmed. Please try again or use the email link."}
        </div>
      </form>
    </section>
  );
}
