/**
 * shoot-thumbs.js — regenerate the card artwork in public/thumbs/.
 *
 * Each frame is captured from the experience itself: the page is loaded from
 * public/experiences/, driven to a chosen moment through the global object it
 * exposes (GP / TREE / App / JARVIS), then screenshotted.
 *
 * This is a maintenance tool, not part of the build — the generated JPEGs are
 * committed. It needs playwright-core and a Chromium build; both are resolved
 * from the environment rather than installed here, so the app itself stays a
 * three-dependency Next.js project.
 *
 *   node tools/shoot-thumbs.js                  # all four
 *   node tools/shoot-thumbs.js glorious-purpose # just one
 *
 * Env overrides: PW_DIR (folder holding playwright-core), CHROME (browser exe).
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const { createRequire } = require("module");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public", "thumbs");
const SRC = path.join(ROOT, "public", "experiences");
const CACHE = path.join(__dirname, ".cdn-cache");

/* ---- resolve playwright-core from wherever it happens to live ---- */
function loadPlaywright() {
  const candidates = [
    process.env.PW_DIR,
    ROOT,
    path.join(ROOT, "..", "cinematic-workbench", "harness"),
  ].filter(Boolean);
  for (const dir of candidates) {
    try {
      return createRequire(path.join(dir, "package.json"))("playwright-core");
    } catch {
      /* try the next one */
    }
  }
  throw new Error(
    "playwright-core not found. Install it (npm i -D playwright-core) or set PW_DIR.",
  );
}

const CHROME =
  process.env.CHROME ||
  path.join(
    os.homedir(),
    "AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe",
  );

/* ---- what to capture, and when ---- */
const SHOTS = [
  {
    slug: "glorious-purpose",
    // The closing frame: World Tree in bloom under the TVA's own epitaph.
    ready: () => window.GP && window.GP.attached,
    seek: (t) => {
      window.GP.T = t;
    },
    at: 235,
    settle: 5000,
  },
  {
    slug: "infinity-portfolio",
    ready: () => window.App && window.App.engineAttached,
    settle: 7000,
  },
  {
    slug: "timeline-tree",
    // COMPLETE stage: canopy grown, heart lit.
    ready: () => window.TREE && window.TREE.attached,
    seek: (t) => {
      window.TREE.T = t;
    },
    at: 66,
    settle: 5000,
  },
  {
    slug: "jarvis-ui",
    // Idle: the core is centred and the whole neural web is in frame. Driving a
    // query pulls the camera off to one side, which reads worse on a card.
    ready: () => !!window.JARVIS,
    settle: 9000,
  },
];

/* ---- disk-cached CDN so a slow network never drops a page into 2D ---- */
async function cacheCdn(page) {
  fs.mkdirSync(CACHE, { recursive: true });
  await page.route("**/cdn.jsdelivr.net/**", async (route) => {
    const file = path.join(
      CACHE,
      encodeURIComponent(route.request().url()).slice(0, 200),
    );
    if (fs.existsSync(file)) {
      return route.fulfill({
        status: 200,
        headers: { "content-type": "text/javascript", "access-control-allow-origin": "*" },
        body: fs.readFileSync(file),
      });
    }
    const res = await route.fetch();
    const body = await res.body();
    if (res.status() === 200) fs.writeFileSync(file, body);
    return route.fulfill({ response: res, body });
  });
}

(async () => {
  const { chromium } = loadPlaywright();
  const only = process.argv.slice(2);
  const list = only.length ? SHOTS.filter((s) => only.includes(s.slug)) : SHOTS;
  if (!list.length) throw new Error("no matching experience: " + only.join(", "));

  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"],
  });

  for (const shot of list) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
    const problems = [];
    page.on("pageerror", (e) => problems.push(e.message.slice(0, 160)));
    await cacheCdn(page);

    const file = path.join(SRC, shot.slug + ".html").split(path.sep).join("/");
    const url = "file:///" + file;
    await page.goto(url);
    await page.waitForFunction(shot.ready, null, { timeout: 60000 });

    if (shot.seek) await page.evaluate(shot.seek, shot.at);
    await page.waitForTimeout(shot.settle);
    if (shot.after) await shot.after(page);

    const out = path.join(OUT, shot.slug + ".jpg");
    await page.screenshot({ path: out, type: "jpeg", quality: 88 });
    const kb = Math.round(fs.statSync(out).size / 1024);
    console.log(
      `${shot.slug.padEnd(20)} ${String(kb).padStart(4)} KB` +
        (problems.length ? `  errors: ${problems.join(" | ")}` : ""),
    );
    await page.close();
  }

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
