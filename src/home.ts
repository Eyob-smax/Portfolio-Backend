import { profile } from "./content.js";

const SITE = "https://eyobsimachew.vercel.app";

interface Endpoint {
  method: "GET" | "POST";
  path: string;
  about: string;
  /** Requests the page can send. POST routes have none: they would write data. */
  example?: string;
}

const endpoints: Endpoint[] = [
  { method: "GET", path: "/health", about: "Whether the server is up and what it is connected to", example: "/health" },
  { method: "GET", path: "/posts", about: "Journal posts, newest first. Takes max and topic", example: "/posts?max=2" },
  {
    method: "GET",
    path: "/ai/stream",
    about: "Answers a question about Eyob, streamed as it is written",
    example: "/ai/stream?topic=What%20has%20Eyob%20built%20with%20NestJS%3F",
  },
  { method: "POST", path: "/messages", about: "Receives the contact form" },
];

const rows = endpoints
  .map(({ method, path, about, example }) => {
    const label = `<span class="method">${method}</span><span class="path">${path}</span><span class="about">${about}</span>`;
    return example
      ? `<li><button type="button" data-url="${example}" aria-pressed="false">${label}</button></li>`
      : `<li><div>${label}</div></li>`;
  })
  .join("");

/** The API's front page: its routes, and a panel that calls them for real. */
export const homePage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portfolio API | ${profile.name}</title>
<meta name="description" content="The API behind ${profile.name}'s portfolio.">
<meta name="theme-color" content="#1546d8">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231546d8'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%23ffd426'/%3E%3C/svg%3E">
<style>
@font-face{font-family:"Schibsted Grotesk";src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2) format("woff2");font-weight:400 900;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url(https://cdn.jsdelivr.net/npm/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2) format("woff2");font-weight:400 700;font-display:swap}
*{box-sizing:border-box;margin:0}
body{background:#1546d8;color:#fff;font:1rem/1.55 "Instrument Sans","Helvetica Neue",Arial,sans-serif;min-height:100vh}
main{max-width:77.5rem;margin:auto;padding:clamp(2rem,6vh,5rem) max(5vw,1.25rem);display:grid;gap:3rem}
h1,h2{font-family:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;letter-spacing:-.02em;line-height:1.08;text-wrap:balance}
h1{font-size:clamp(2.2rem,5vw,3.6rem);max-width:16ch}
h2{font-size:1.25rem}
.intro{margin-top:1.25rem;font-size:1.125rem;max-width:48ch}
a{color:inherit;text-underline-offset:.25em}
.status{display:inline-block;margin-top:1.5rem;background:#ffd426;color:#0c1226;font-weight:600;border-radius:.6rem;padding:.55rem 1rem}
ul{list-style:none;padding:0;margin-top:2.25rem;border-bottom:1px solid #ffffff59}
li{border-top:1px solid #ffffff59}
li>*{display:grid;grid-template-columns:3.5rem 1fr;gap:.1rem .75rem;width:100%;padding:.9rem .75rem;text-align:left;font:inherit;color:inherit;background:none;border:0}
button{cursor:pointer}
li>button:hover{background:#0f36ac}
li>button[aria-pressed=true]{background:#fff;color:#0c1226}
.path{font-weight:600}
.about{grid-column:2}
.panel{background:#fff;color:#0c1226;border-radius:1rem;padding:clamp(1.1rem,3vw,1.75rem);min-width:0;display:flex;flex-direction:column;min-height:26rem}
.request{margin-top:.6rem;overflow-wrap:anywhere;color:#4f5877}
pre{flex:1;margin-top:1rem;padding-top:1rem;border-top:1px solid #d6dcec;font:.9rem/1.6 ui-monospace,"SF Mono",Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-height:26rem;overflow-y:auto}
:focus-visible{outline:3px solid #ffd426;outline-offset:2px;box-shadow:0 0 0 2px #0c1226}
@media(min-width:60rem){main{grid-template-columns:1fr 1.05fr;gap:4rem;align-items:center;min-height:100vh}}
</style>
</head>
<body>
<main>
  <div>
    <h1>The API behind Eyob's portfolio</h1>
    <p class="intro">It serves the journal, answers questions about Eyob, and receives messages for <a href="${SITE}">${SITE.replace("https://", "")}</a>. Pick a route to call it.</p>
    <p class="status" id="status" role="status">Checking the server…</p>
    <ul>${rows}</ul>
  </div>
  <section class="panel" aria-label="Response">
    <h2 id="result">Response</h2>
    <p class="request" id="request"></p>
    <pre id="output" tabindex="0" aria-live="polite"></pre>
  </section>
</main>
<script>
const $ = (id) => document.getElementById(id);
const buttons = [...document.querySelectorAll("button[data-url]")];
let stream, latest = 0;

function readStream(url, call) {
  stream = new EventSource(url);
  const start = performance.now();
  const stop = (title) => { stream.close(); if (call === latest) $("result").textContent = title; };
  let begun = false;
  stream.addEventListener("chunk", (event) => {
    if (!begun) { begun = true; $("output").textContent = ""; $("result").textContent = "Streaming, first words after " + Math.round(performance.now() - start) + " ms"; }
    $("output").textContent += JSON.parse(event.data);
  });
  stream.addEventListener("end", () => stop("Finished in " + Math.round(performance.now() - start) + " ms"));
  stream.addEventListener("failed", (event) => { stop("The assistant is unavailable"); $("output").textContent = JSON.parse(event.data); });
  stream.onerror = () => stop("The connection was lost");
}

async function call(button) {
  const id = ++latest, url = button.dataset.url;
  stream?.close();
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  $("request").textContent = "GET " + decodeURIComponent(url);
  $("result").textContent = "Waiting…";
  $("output").textContent = "";
  if (url.startsWith("/ai/")) return readStream(url, id);
  const start = performance.now();
  try {
    const res = await fetch(url);
    const body = await res.json();
    if (id !== latest) return;
    $("result").textContent = res.status + " in " + Math.round(performance.now() - start) + " ms";
    $("output").textContent = JSON.stringify(body, null, 2);
    return { ok: res.ok, body };
  } catch {
    if (id === latest) $("result").textContent = "The server did not answer";
  }
}

buttons.forEach((button) => button.addEventListener("click", () => call(button)));
call(buttons[0]).then((health) => {
  if (!health?.ok) { $("status").textContent = "The server is not answering"; return; }
  const missing = [];
  if (!health.body.databaseConfigured) missing.push("journal");
  if (!health.body.aiConfigured) missing.push("assistant");
  $("status").textContent = missing.length ? "Running, with the " + missing.join(" and ") + " not set up" : "Up and running";
});
</script>
</body>
</html>`;
