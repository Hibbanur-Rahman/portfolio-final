import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { ThemeProvider, useTheme } from "@/components/theme-provider";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import GithubActivity from "@/components/sections/GithubActivity";
import Contact from "@/components/sections/Contact";
import "./portfolio.css";

const navigation = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <header className="site-header">
      <div className="site-width header-inner">
        <a href="#about" className="brand" onClick={() => setOpen(false)}>
          <img className="brand-mark" src="/favicon.svg" alt="" width="40" height="40" />
          <span>Hibbanur Rahman</span>
        </a>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {navigation.map(([label, url]) => <a key={url} href={url} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label={dark ? "Use light theme" : "Use dark theme"} onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Analytics />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" className="site-width">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <GithubActivity />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="site-width footer-inner">
          <span>© {new Date().getFullYear()} Hibbanur Rahman</span>
          <a href="#about">Back to top</a>
        </div>
      </footer>
    </ThemeProvider>
  );
}
