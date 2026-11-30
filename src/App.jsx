import { useLayoutEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider, useTheme } from "@/components/theme-provider";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import FeaturedProjects, { ProjectDirectory, ProjectDetail } from "@/components/sections/Projects";
import { BlogDirectory, BlogPost, LatestPosts } from "@/components/Blog";
import GithubActivity from "@/components/sections/GithubActivity";
import Contact from "@/components/sections/Contact";
import PageHeading, { NotFound } from "@/components/PageHeading";
import "./portfolio.css";

function Header() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { pathname, hash } = useLocation();
  const onHome = pathname === "/" && !hash;
  const menuButton = useRef(null);
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const close = () => setOpen(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        close();
        menuButton.current?.focus();
      }
    }}>
      <div className="site-width header-inner">
        <Link to="/" className="brand" onClick={close}>
          <img className="brand-mark" src="/favicon.svg" alt="" width="36" height="36" />
          <span>Hibbanur Rahman</span>
        </Link>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <Link to="/" aria-current={onHome ? "page" : undefined} onClick={close}>Home</Link>
          <NavLink to="/projects" onClick={close}>Projects</NavLink>
          <NavLink to="/blog" onClick={close}>Blog</NavLink>
          <Link to="/#experience" aria-current={pathname === "/" && hash === "#experience" ? "location" : undefined} onClick={close}>Experience</Link>
          <Link to="/#github-activity" aria-current={pathname === "/" && hash === "#github-activity" ? "location" : undefined} onClick={close}>GitHub</Link>
          <Link className="mobile-contact" to="/#contact" onClick={close}>Contact</Link>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button" aria-label={dark ? "Use light theme" : "Use dark theme"} onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="site-button header-contact" to="/#contact" onClick={close}>Get in touch</Link>
          <button type="button" ref={menuButton} className="icon-button menu-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function RoutePosition() {
  const { pathname, hash, key } = useLocation();
  const previous = useRef(null);
  const fragmentNavigation = hash ? key : null;

  useLayoutEffect(() => {
    const isNavigation = previous.current !== null && previous.current !== pathname + hash;
    previous.current = pathname + hash;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView({ block: "start", behavior: "instant" });
      if (isNavigation && target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (isNavigation) document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [pathname, hash, fragmentNavigation]);

  return null;
}

function Home() {
  return (
    <>
      <PageHeading title="Hibbanur Rahman | Full-Stack Software Engineer" path="/" />
      <Hero />
      <FeaturedProjects />
      <GithubActivity />
      <LatestPosts />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Analytics />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" className="site-width" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectDirectory />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/blog" element={<BlogDirectory />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <RoutePosition />
      <footer className="site-footer">
        <div className="site-width footer-inner">
          <span>© {new Date().getFullYear()} Hibbanur Rahman</span>
          <nav aria-label="Footer">
            <Link to="/projects">Projects</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/#contact">Contact</Link>
          </nav>
        </div>
      </footer>
    </ThemeProvider>
  );
}
