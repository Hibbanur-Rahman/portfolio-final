const DAY = 86_400_000;

export function parseContributions(payload) {
  if (!Array.isArray(payload?.contributions)) throw new Error("Missing contributions");

  const days = new Map();
  for (const item of payload.contributions) {
    if (!item || typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) continue;
    const time = Date.parse(item.date);
    const { count, level } = item;
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== item.date || !Number.isInteger(count) || count < 0) continue;

    const intensity = Number.isInteger(level) && level >= 1 && level <= 4 ? level : 1;
    days.set(time, { time, count, level: count === 0 ? 0 : intensity });
  }
  if (!days.size) throw new Error("No valid contribution days");
  const sorted = [...days.values()].sort((a, b) => a.time - b.time);
  // The rolling-year feed can include the start of its first calendar week.
  if (sorted.at(-1).time - sorted[0].time > (366 + 6) * DAY) throw new Error("Unexpected contribution range");
  return sorted;
}

export function summarizeContributions(days, now = Date.now()) {
  let total = 0;
  let longest = 0;
  let streak = 0;
  let previous = null;
  let latestActiveRun = { time: -Infinity, length: 0 };
  for (const day of days) {
    total += day.count;
    streak = day.count > 0 ? (day.time - previous === DAY ? streak + 1 : 1) : 0;
    longest = Math.max(longest, streak);
    if (streak > 0) latestActiveRun = { time: day.time, length: streak };
    previous = day.time;
  }

  const yesterday = (Math.floor(now / DAY) - 1) * DAY;
  const current = latestActiveRun.time >= yesterday ? latestActiveRun.length : 0;
  return { total, longest, current: previous >= yesterday ? current : null };
}

export function calendarLayout(days) {
  const start = days[0].time - new Date(days[0].time).getUTCDay() * DAY;
  const weekCount = Math.floor((days.at(-1).time - start) / (7 * DAY)) + 1;
  const positions = days.map(({ time }) => {
    const offset = (time - start) / DAY;
    return { column: Math.floor(offset / 7) + 1, row: (offset % 7) + 1 };
  });

  const months = days.flatMap(({ time }, index) => {
    const date = new Date(time);
    const { column } = positions[index];
    if (date.getUTCDate() !== 1) return [];
    return [{ column: Math.min(column, Math.max(1, weekCount - 1)), time }];
  });

  return { weekCount, positions, months };
}
