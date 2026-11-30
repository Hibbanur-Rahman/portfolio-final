import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getHeadTags } from "@/lib/seo";

export default function PageHeading() {
  const { pathname } = useLocation();

  useEffect(() => {
    const tags = getHeadTags(pathname);
    const fragment = document.createDocumentFragment();
    for (const { tag, attrs, text } of tags) {
      const element = document.createElement(tag);
      element.setAttribute("data-seo", "");
      for (const [name, value] of Object.entries(attrs ?? {})) element.setAttribute(name, value);
      if (text !== undefined) element.textContent = text;
      fragment.append(element);
    }
    document.head.querySelectorAll("[data-seo]").forEach((element) => element.remove());
    document.head.append(fragment);
  }, [pathname]);

  return null;
}

export function NotFound({ section }) {
  const directory = section === "Projects" ? "/projects" : "/blog";
  return (
    <section className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found<span>.</span></h1>
      <p className="muted">This page may have moved, or the link may be incomplete.</p>
      <Link className="site-button primary" to={section ? directory : "/"}>{section ? `Back to ${section}` : "Go to homepage"}</Link>
    </section>
  );
}
