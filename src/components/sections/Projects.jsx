import { ExternalLink, Github, Search, X } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { NotFound } from "@/components/PageHeading";
import { projects } from "@/data/projects";

const categories = ["All", "Web apps", "Mobile", "Websites", "Dev tools"];
const highlights = [
  {
    ...projects.find(({ slug }) => slug === "instierp"),
    title: "InstiERP",
    description: "A school management platform that connects administrators, teachers, students, and families across web and mobile.",
  },
  {
    ...projects.find(({ slug }) => slug === "bharatiya-care"),
    title: "Bharatiya Care",
    description: "A healthcare and pharmacy platform that brings service discovery and medicine ordering together.",
  },
];

function ProjectCard({ project, heading: Heading = "h3" }) {
  return (
    <article className="project-card">
      <Link className="project-card-link" to={`/projects/${project.slug}`}>
        <div className="project-media">
          <div className="project-window">
            <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
            <img src={project.image} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
        <div className="project-content">
          <p className="card-meta">{project.categories.join(" · ")}</p>
          <Heading>{project.title}</Heading>
          <p className="muted">{project.description}</p>
          <ul className="chips" aria-label="Technologies">
            {project.technologies.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </Link>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow">Portfolio</p><h2 id="projects-title">Selected work<span>.</span></h2></div>
        <Link className="site-button" to="/projects">All {projects.length} projects</Link>
      </div>
      <div className="project-grid">
        {highlights.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

export function ProjectDirectory() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = categories.includes(params.get("type")) ? params.get("type") : "All";
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = projects.filter((project) => {
    const searchText = [project.title, project.description, ...project.technologies, ...project.categories].join(" ").toLowerCase();
    return (category === "All" || project.categories.includes(category)) && terms.every((term) => searchText.includes(term));
  });

  function updateFilter(key, value) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  }

  return (
    <section className="directory">
      <header className="page-intro">
        <p className="eyebrow">Portfolio</p>
        <h1>Projects<span>.</span></h1>
        <p className="muted">Explore the apps, websites, and developer tools I’ve built. Search by name or technology, or filter by project type.</p>
      </header>
      <div className="directory-controls">
        <div className="filter-list" role="group" aria-label="Project type">
          {categories.map((option) => (
            <button className="filter-button" type="button" key={option} aria-pressed={category === option} onClick={() => updateFilter("type", option === "All" ? "" : option)}>{option}</button>
          ))}
        </div>
        <div className="search-box">
          <Search aria-hidden="true" size={18} />
          <input type="search" value={query} aria-label="Search projects" placeholder="Search projects" onChange={(event) => updateFilter("q", event.target.value)} />
        </div>
      </div>
      <p className="result-count muted" aria-live="polite">{results.length} {results.length === 1 ? "project" : "projects"}</p>
      {results.length > 0 ? (
        <div className="project-grid archive-grid">
          {results.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
        </div>
      ) : (
        <div className="surface empty-state">
          <h2>No matching projects</h2>
          <p className="muted">Try a different term or clear the filters.</p>
          <button className="site-button" type="button" onClick={() => setParams({}, { replace: true })}><X size={16} /> Clear filters</button>
        </div>
      )}
    </section>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound section="Projects" />;

  return (
    <article className="project-detail">
      <header className="page-intro">
        <Link className="back-link" to="/projects">All projects</Link>
        <p className="eyebrow">{project.categories.join(" · ")}</p>
        <h1>{project.title}</h1>
        <p className="muted">{project.description}</p>
        <div className="action-row">
          {project.link && <a className="site-button primary" href={project.link} target="_blank" rel="noreferrer"><ExternalLink size={16} /> {project.dashboard ? "Landing page" : "Open project"}</a>}
          {project.dashboard && <a className="site-button" href={project.dashboard} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Dashboard</a>}
          {project.github && <a className="site-button" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
        </div>
      </header>
      <figure>
        <div className="project-media detail-media">
          <div className="project-window">
            <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
            <img src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.title}`} decoding="async" />
          </div>
        </div>
        <figcaption className="screenshot-caption">
          <a className="back-link" href={project.image} target="_blank" rel="noreferrer">Open full preview</a>
        </figcaption>
      </figure>
      {project.adminImage && (
        <details className="admin-preview">
          <summary>Admin dashboard preview</summary>
          <a href={project.adminImage} target="_blank" rel="noreferrer">
            <img src={project.adminImage} alt={project.adminImageAlt} loading="lazy" decoding="async" />
            <span className="back-link">Open full dashboard preview</span>
          </a>
        </details>
      )}
      <div className="detail-columns">
        <section>
          <h2>Key features</h2>
          <ul className="detail-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section>
          <h2>Technologies</h2>
          <ul className="chips">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
    </article>
  );
}
