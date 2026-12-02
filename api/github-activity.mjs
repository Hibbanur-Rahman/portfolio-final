import { env } from "node:process";
import { parseContributions } from "../src/lib/contributions.js";

const username = "Hibbanur-Rahman";
const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
const query = `
  query ContributionCalendar($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`;

async function fetchJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(6_000) });
  if (!response.ok) throw new Error(`Contribution request failed (${response.status})`);
  return response.json();
}

async function githubCalendar(token) {
  const payload = await fetchJson("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
  });
  const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
  if (payload.errors?.length || !calendar) throw new Error("GitHub contribution calendar unavailable");
  return { contributions: calendar.weeks.flatMap(({ contributionDays }) =>
    contributionDays.map(({ date, contributionCount, contributionLevel }) => ({
      date, count: contributionCount, level: levels.indexOf(contributionLevel),
    })),
  ) };
}

async function loadCalendar(token) {
  if (token) {
    try {
      const payload = await githubCalendar(token);
      parseContributions(payload);
      return payload;
    } catch {
      // Keep the public calendar available during GitHub API or credential failures.
    }
  }

  const payload = await fetchJson(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
  parseContributions(payload);
  return payload;
}

export default async function githubActivity(request, response, token = env.GITHUB_TOKEN) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.statusCode = 405;
    response.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  try {
    const calendar = await loadCalendar(token);
    response.setHeader("Cache-Control", "public, max-age=300, s-maxage=900, stale-while-revalidate=3600");
    response.end(JSON.stringify(calendar));
  } catch {
    response.statusCode = 502;
    response.end(JSON.stringify({ error: "GitHub contributions are temporarily unavailable." }));
  }
}
