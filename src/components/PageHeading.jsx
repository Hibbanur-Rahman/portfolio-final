import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function PageHeading({ title, path, description, type = "website", noIndex = false }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const url = path ? new URL(path, "https://www.hibban.in").href : undefined;
    const metadata = [
      ['link[rel="canonical"]', "href", url],
      ['meta[property="og:url"]', "content", url],
      ['meta[property="og:title"]', "content", title],
      ['meta[property="og:type"]', "content", type],
      ['meta[name="robots"]', "content", noIndex ? "noindex" : undefined],
      ['meta[name="title"]', "content", title],
      ['meta[name="twitter:title"]', "content", title],
      ['meta[name="twitter:url"]', "content", url],
      ['meta[name="description"]', "content", description],
      ['meta[property="og:description"]', "content", description],
      ['meta[name="twitter:description"]', "content", description],
    ];
    const updates = metadata.flatMap(([selector, attribute, value]) => {
      const node = document.querySelector(selector);
      if (!node || !value) return [];
      const original = node.getAttribute(attribute);
      node.setAttribute(attribute, value);
      return [[node, attribute, original]];
    });
    return () => {
      document.title = previousTitle;
      for (const [node, attribute, original] of updates) {
        if (original === null) node.removeAttribute(attribute);
        else node.setAttribute(attribute, original);
      }
    };
  }, [title, path, description, type, noIndex]);

  return null;
}

export function NotFound({ section }) {
  const directory = section === "Projects" ? "/projects" : "/blog";
  return (
    <section className="page-intro">
      <PageHeading title="Page not found | Hibbanur Rahman" noIndex />
      <p className="eyebrow">404</p>
      <h1>Page not found<span>.</span></h1>
      <p className="muted">This page may have moved, or the link may be incomplete.</p>
      <Link className="site-button primary" to={section ? directory : "/"}>{section ? `Back to ${section}` : "Go to homepage"}</Link>
    </section>
  );
}
