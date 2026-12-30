/**
 * Draws public/og.png (1200x630), the card shown when a synaplift.com link is
 * shared, from the current app icon and phone screenshot.
 *
 *   npm run og
 *
 * Uses the Chromium headless shell that Playwright installs. The full Chrome
 * app does not work here: it keeps running after the screenshot. Set
 * HEADLESS_SHELL_PATH to use a shell from another place. The site font comes
 * from the build, so it runs `npm run build` first if there is none.
 */
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SCREENSHOT = "public/assets/screenshots/feature-coach.png";
const ICON = "public/assets/branding/synaplift-app-icon.png";
const OUTPUT = "public/og.png";
const WIDTH = 1200;
const HEIGHT = 630;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fromRoot = (file) => path.join(root, file);

function findHeadlessShell() {
  if (process.env.HEADLESS_SHELL_PATH) return process.env.HEADLESS_SHELL_PATH;
  const cache =
    process.platform === "darwin"
      ? path.join(homedir(), "Library/Caches/ms-playwright")
      : path.join(homedir(), ".cache/ms-playwright");
  const found = (existsSync(cache) ? readdirSync(cache) : [])
    .filter((dir) => /^chromium_headless_shell-\d+$/.test(dir))
    .sort()
    .reverse()
    .flatMap((dir) => [
      path.join(cache, dir, "chrome-mac/headless_shell"),
      path.join(cache, dir, "chrome-linux/headless_shell"),
    ])
    .find((file) => existsSync(file));
  if (!found) {
    throw new Error("No Playwright headless shell. Set HEADLESS_SHELL_PATH.");
  }
  return found;
}

/** The latin file of the site font. Next marks preloaded fonts with "-s.p". */
function findFont() {
  const dir = fromRoot("out/_next/static/media");
  const pick = () =>
    existsSync(dir) &&
    readdirSync(dir).find((file) => file.endsWith("-s.p.woff2"));
  if (!pick()) {
    execFileSync("npm", ["run", "build"], { cwd: root, stdio: "inherit" });
  }
  const file = pick();
  if (!file) throw new Error(`No preloaded font in ${dir}.`);
  return path.join(dir, file);
}

const dataUri = (file, type) =>
  `data:${type};base64,${readFileSync(file).toString("base64")}`;

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: Geist;
    font-weight: 100 900;
    src: url(${dataUri(findFont(), "font/woff2")}) format("woff2");
  }
  * { box-sizing: border-box; margin: 0; }
  body {
    position: relative;
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: #0a0a0a;
    color: #fff;
    font-family: Geist, sans-serif;
  }
  .grid {
    position: absolute;
    inset: 0;
    opacity: 0.6;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .glow { position: absolute; border-radius: 50%; filter: blur(90px); }
  .blue { top: -220px; left: 180px; width: 720px; height: 420px; background: rgba(0,204,255,0.16); }
  .green { right: -40px; bottom: -120px; width: 460px; height: 460px; background: rgba(57,255,20,0.13); }
  .copy {
    position: absolute;
    left: 80px;
    top: 0;
    bottom: 0;
    width: 690px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .brand { display: flex; align-items: center; gap: 20px; font-size: 40px; font-weight: 900; letter-spacing: -0.025em; }
  .brand img { width: 84px; height: 84px; border-radius: 22%; box-shadow: 0 0 0 1px rgba(255,255,255,0.1); }
  h1 { margin-top: 40px; font-size: 82px; font-weight: 900; line-height: 1.06; white-space: nowrap; letter-spacing: -0.03em; }
  h1 span {
    display: block;
    background: linear-gradient(to right, #00ccff, #fff, #39ff14);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    /* Room for descenders inside the clipped gradient. */
    padding-bottom: 0.12em;
  }
  .phone {
    position: absolute;
    top: 56px;
    right: 88px;
    width: 336px;
    padding: 3px;
    border: 1px solid rgba(255,255,255,0.14);
    border-radius: 42px;
    background: #0a0a0a;
    box-shadow: 0 24px 60px -14px rgba(0,0,0,0.7), 0 0 70px -10px rgba(0,204,255,0.35);
  }
  .phone img { display: block; width: 100%; aspect-ratio: 473 / 948; border-radius: 38px; }
</style>
<body>
  <div class="glow blue"></div>
  <div class="glow green"></div>
  <div class="grid"></div>
  <div class="copy">
    <div class="brand"><img src="${dataUri(fromRoot(ICON), "image/png")}" alt="">SynapLift</div>
    <h1>A coach that<span>knows your lifts.</span></h1>
  </div>
  <div class="phone"><img src="${dataUri(fromRoot(SCREENSHOT), "image/png")}" alt=""></div>
</body>`;

const work = mkdtempSync(path.join(tmpdir(), "synaplift-og-"));
try {
  const page = path.join(work, "og.html");
  writeFileSync(page, html);
  execFileSync(
    findHeadlessShell(),
    [
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${path.join(work, "profile")}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      `--screenshot=${fromRoot(OUTPUT)}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore", timeout: 30_000, killSignal: "SIGKILL" },
  );
  const png = readFileSync(fromRoot(OUTPUT));
  const size = [png.readUInt32BE(16), png.readUInt32BE(20)];
  if (size[0] !== WIDTH || size[1] !== HEIGHT) {
    throw new Error(`${OUTPUT} is ${size.join("x")}, not ${WIDTH}x${HEIGHT}.`);
  }
  console.log(`${OUTPUT} written (${WIDTH}x${HEIGHT}, ${png.length} bytes)`);
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
