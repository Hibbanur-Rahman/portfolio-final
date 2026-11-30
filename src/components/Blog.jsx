import { Blocks, BookOpen, Database, Smartphone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHeading, { NotFound } from "@/components/PageHeading";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

const coverIcons = { system: Blocks, mobile: Smartphone, database: Database };

function readingTime(post) {
  const words = post.sections.flatMap(({ paragraphs }) => paragraphs).join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function PostCover({ art }) {
  const Icon = coverIcons[art];
  return (
    <div className={`post-cover cover-${art}`} aria-hidden="true">
      <div className="cover-outline cover-outline-one" />
      <div className="cover-outline cover-outline-two" />
      <div className="cover-symbol"><Icon size={40} strokeWidth={1.6} /></div>
    </div>
  );
}

function PostGrid({ heading: Heading = "h3" }) {
  return (
    <div className="post-grid">
      {posts.map((post) => (
        <article key={post.slug} className="post-card">
          <Link to={`/blog/${post.slug}`}>
            <PostCover art={post.art} />
            <div className="post-content">
              <p className="card-meta">{post.topic} · {readingTime(post)} min read</p>
              <Heading>{post.title}</Heading>
              <p className="muted">{post.summary}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function LatestPosts() {
  return (
    <section className="portfolio-section" aria-labelledby="writing-title">
      <div className="section-heading">
        <div><p className="eyebrow">Blog</p><h2 id="writing-title">Engineering notes<span>.</span></h2></div>
        <Link className="site-button" to="/blog"><BookOpen size={17} /> Read the blog</Link>
      </div>
      <PostGrid />
    </section>
  );
}

export function BlogDirectory() {
  return (
    <section className="directory">
      <PageHeading title="Blog | Hibbanur Rahman" description="Engineering notes from Hibbanur Rahman on system design, mobile development, and developer tooling." path="/blog" />
      <header className="page-intro">
        <p className="eyebrow">Blog</p>
        <h1>Engineering notes<span>.</span></h1>
        <p className="muted">Practical notes on application architecture, mobile workflows, and the tools used to build them.</p>
      </header>
      <PostGrid heading="h2" />
    </section>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return <NotFound section="Blog" />;

  const related = projects.find((project) => project.slug === post.project);
  return (
    <article className="article-page">
      <PageHeading title={`${post.title} | Hibbanur Rahman`} path={`/blog/${slug}`} description={post.summary} type="article" />
      <header className="page-intro">
        <Link className="back-link" to="/blog">All articles</Link>
        <p className="eyebrow">{post.topic} · {readingTime(post)} min read</p>
        <h1>{post.title}</h1>
        <p className="muted">{post.summary}</p>
      </header>
      <PostCover art={post.art} />
      <div className="article-body">
        {post.sections.map(({ title, paragraphs }) => (
          <section key={title}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        {related && <div className="surface related-project">
          <p className="eyebrow">Related project</p>
          <Link to={`/projects/${related.slug}`}>{related.title}</Link>
        </div>}
      </div>
    </article>
  );
}
