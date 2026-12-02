const endpoint = "https://script.google.com/macros/s/AKfycbwnE8eIWK6XEiunGRhIQtniaO_8Pw8OglR-TOmf89npI8MzIDbvT9Wyfm68NSm-o0uS/exec";
const fields = ["name", "email", "subject", "message"];

async function readSubmission(request) {
  if (request.body !== undefined) {
    return typeof request.body === "string" ? JSON.parse(request.body) : request.body;
  }

  let body = "";
  request.setEncoding("utf8");
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    body += chunk;
    if (body.length > 32_768) throw new Error("Submission too large");
  }
  return JSON.parse(body);
}

export default async function contact(request, response) {
  function reply(statusCode, status) {
    response.statusCode = statusCode;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.end(JSON.stringify({ status }));
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return reply(405, "error");
  }
  if (request.headers["content-type"]?.split(";")[0] !== "application/json") {
    return reply(415, "error");
  }

  let submission;
  try {
    submission = await readSubmission(request);
  } catch {
    return reply(400, "error");
  }

  const payload = {};
  for (const field of fields) {
    const value = typeof submission?.[field] === "string" ? submission[field].trim() : "";
    if (!value) return reply(400, "error");
    // Apps Script appends values to Sheets, where a leading equals sign starts a formula.
    payload[field] = value.startsWith("=") ? `'${value}` : value;
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(payload.email)) return reply(400, "error");

  try {
    const result = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    if (!result.ok || (await result.json()).status !== "success") return reply(502, "error");
    return reply(200, "success");
  } catch {
    return reply(502, "error");
  }
}
