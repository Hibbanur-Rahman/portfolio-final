import { useState } from "react";
import { Github } from "lucide-react";

const username = "Hibbanur-Rahman";

export default function GithubActivity() {
  const [graphFailed, setGraphFailed] = useState(false);
  return (
    <section id="github-activity" className="portfolio-section" aria-labelledby="activity-title">
      <div className="section-heading">
        <h2 id="activity-title">GitHub activity<span>.</span></h2>
        <a className="site-button" href={`https://github.com/${username}`}><Github size={17} /> GitHub profile</a>
      </div>
      <div className="surface activity-card">
        {graphFailed ? <p className="muted">The contribution chart is unavailable. Visit my GitHub profile to see recent activity.</p> : (
          <img loading="lazy" onError={() => setGraphFailed(true)} src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&hide_border=true&bg_color=transparent&color=888899&line=9575ff&point=9575ff&area=true`} alt="Recent GitHub contributions by Hibbanur Rahman" width="1200" height="360" />
        )}
      </div>
    </section>
  );
}
