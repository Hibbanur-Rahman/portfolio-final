import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import portrait from "@/assets/images/hibban_photo.jpg";

export const siteUrl = "https://www.hibban.in";
const name = "Hibbanur Rahman";
const socialImage = `${siteUrl}/og-image.png`;
const homeDescription = "Hibbanur Rahman is a full-stack developer building ERP, e-commerce, and logistics software for web, mobile, and desktop.";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#hibbanur-rahman`,
    name,
    image: new URL(portrait, siteUrl).href,
    url: `${siteUrl}/`,
    description: homeDescription,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Alt-Switch Software Services" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Maulana Azad National Urdu University" },
    sameAs: [
      "https://github.com/Hibbanur-Rahman",
      "https://www.linkedin.com/in/hibbanur-rahman/",
      "https://x.com/hibbanur_rahman",
      "https://www.instagram.com/hibbanur_rahman/",
    ],
  },
};

const pages = new Map([
  ["/", { title: `${name} | Full-Stack Developer`, description: homeDescription, schema: profile }],
  ["/projects", { title: `Projects | ${name}`, description: "Explore web, mobile, and developer-tool projects by Hibbanur Rahman, including school ERP, healthcare, and logistics software." }],
  ["/blog", { title: `Engineering Blog | ${name}`, description: "Engineering notes from Hibbanur Rahman on system design, mobile development, and developer tooling." }],
  ...projects.map((project) => [
    `/projects/${project.slug}`,
    { title: `${project.title} | ${name}`, description: project.description },
  ]),
  ...posts.map((post) => [
    `/blog/${post.slug}`,
    {
      title: `${post.title} | ${name}`,
      description: post.summary,
      type: "article",
      schema: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.summary,
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        author: { "@type": "Person", name, url: `${siteUrl}/` },
      },
    },
  ]),
]);

export const pagePaths = [...pages.keys()];

export function getHeadTags(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  const page = pages.get(path);
  const title = page?.title ?? `Page not found | ${name}`;
  const description = page?.description ?? "This portfolio page could not be found.";
  const meta = (name, content) => ({ tag: "meta", attrs: { name, content } });
  const og = (property, content) => ({ tag: "meta", attrs: { property, content } });
  const tags = [
    { tag: "title", text: title },
    meta("description", description),
    meta("robots", page ? "index, follow" : "noindex"),
  ];
  if (!page) return tags;

  const url = siteUrl + path;
  tags.push(
    { tag: "link", attrs: { rel: "canonical", href: url } },
    og("og:type", page.type ?? "website"),
    og("og:url", url),
    og("og:title", title),
    og("og:description", description),
    og("og:image", socialImage),
    og("og:image:width", "1200"),
    og("og:image:height", "630"),
    og("og:image:alt", "Hibbanur Rahman, full-stack developer"),
    og("og:site_name", "Hibbanur Rahman Portfolio"),
    og("og:locale", "en_US"),
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", title),
    meta("twitter:description", description),
    meta("twitter:image", socialImage),
    meta("twitter:image:alt", "Hibbanur Rahman, full-stack developer"),
    meta("twitter:creator", "@hibbanur_rahman"),
  );
  if (page.schema) {
    tags.push({ tag: "script", attrs: { type: "application/ld+json" }, text: JSON.stringify(page.schema).replace(/</g, "\\u003c") });
  }
  return tags;
}
