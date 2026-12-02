import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, Flame, Github, Trophy } from "lucide-react";
import { calendarLayout, parseContributions, summarizeContributions } from "@/lib/contributions";

const username = "Hibbanur-Rahman";
const profile = `https://github.com/${username}`;
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });
const number = new Intl.NumberFormat("en");
const navigation = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };

function describeDay(day) {
  return `${fullDate.format(day.time)} · ${number.format(day.count)} ${day.count === 1 ? "contribution" : "contributions"}`;
}

function ContributionCalendar({ days }) {
  const [index, setIndex] = useState(days.length - 1);
  const [hovered, setHovered] = useState(null);
  const scroller = useRef(null);
  const { weekCount, positions, months } = useMemo(() => calendarLayout(days), [days]);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);

  function moveFocus(event, dayIndex) {
    let nextIndex;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = days.length - 1;
    else if (event.key in navigation) nextIndex = dayIndex + navigation[event.key];
    else return;

    event.preventDefault();
    const bounded = Math.max(0, Math.min(days.length - 1, nextIndex));
    scroller.current?.querySelector(`[data-index="${bounded}"]`)?.focus();
  }

  return (
    <div className="calendar-panel">
      <div className="calendar-scroll" ref={scroller}>
        <div className="calendar-layout">
          <div className="calendar-weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
          <div className="calendar-plot" style={{ "--weeks": weekCount }}>
            <div className="calendar-months" aria-hidden="true">
              {months.map(({ column, time }) => <span key={time} style={{ gridColumn: column }}>{month.format(time)}</span>)}
            </div>
            <div className="calendar-days" role="group" aria-label="Daily contributions. Use arrow keys to explore dates." onPointerLeave={() => setHovered(null)}>
              {days.map((day, dayIndex) => (
                <button
                  key={day.time}
                  type="button"
                  className="calendar-cell"
                  style={{ gridColumn: positions[dayIndex].column, gridRow: positions[dayIndex].row }}
                  data-level={day.level}
                  data-index={dayIndex}
                  tabIndex={dayIndex === index ? 0 : -1}
                  aria-label={describeDay(day)}
                  aria-pressed={dayIndex === index}
                  onFocus={() => { setIndex(dayIndex); setHovered(null); }}
                  onPointerEnter={() => setHovered(dayIndex)}
                  onClick={() => setIndex(dayIndex)}
                  onKeyDown={(event) => moveFocus(event, dayIndex)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="calendar-foot">
        <span className="calendar-selected">{describeDay(days[hovered ?? index])}</span>
        <span className="calendar-legend" aria-label="Color scale from fewer to more contributions">
          Less {[0, 1, 2, 3, 4].map((level) => <i key={level} data-level={level} aria-hidden="true" />)} More
        </span>
      </div>
    </div>
  );
}

function ActivityPanel({ days }) {
  const { total, current, longest } = summarizeContributions(days);
  const metrics = [
    { label: "Contributions", value: total, icon: CalendarDays, period: "Past year" },
    { label: "Current streak", value: current, icon: Flame, period: current === 1 ? "day" : "days" },
    { label: "Longest streak", value: longest, icon: Trophy, period: longest === 1 ? "day in the past year" : "days in the past year" },
  ];

  return (
    <div className="activity-panel">
      <dl className="activity-metrics">
        {metrics.map(({ label, value, icon, period }) => {
          const Icon = icon;
          return (
            <div key={label} className="activity-metric">
              <dt><span className="metric-icon" aria-hidden="true"><Icon size={19} /></span>{label}</dt>
              <dd><strong>{value === null ? "—" : number.format(value)}</strong><span>{value === null ? "Awaiting recent data" : period}</span></dd>
            </div>
          );
        })}
      </dl>
      <ContributionCalendar days={days} />
    </div>
  );
}

export default function GithubActivity() {
  const [activity, setActivity] = useState({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    let active = true;
    fetch("/api/github-activity", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to fetch contributions");
        return response.json();
      })
      .then((payload) => {
        if (active) setActivity({ status: "ready", days: parseContributions(payload) });
      })
      .catch(() => {
        if (active) setActivity({ status: "error" });
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return (
    <section id="github-activity" className="portfolio-section" aria-labelledby="activity-title">
      <div className="section-heading">
        <h2 id="activity-title">GitHub activity<span>.</span></h2>
        <a className="site-button" href={profile}><Github size={17} /> GitHub profile</a>
      </div>
      {activity.status === "ready" ? <ActivityPanel days={activity.days} /> : (
        <div className="surface activity-status">
          <p className="muted" role="status">{activity.status === "loading" ? "Loading GitHub contributions…" : "GitHub contributions are temporarily unavailable."}</p>
          {activity.status === "error" && <button className="site-button" type="button" onClick={() => {
            setActivity({ status: "loading" });
            setAttempt((count) => count + 1);
          }}>Try again</button>}
        </div>
      )}
    </section>
  );
}
