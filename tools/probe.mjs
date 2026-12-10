import { chromium } from "playwright-core";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL_ = process.argv[2] || "http://127.0.0.1:8931/";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-gpu-sandbox", "--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", e => errors.push("pageerror: " + e.message));
page.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text()); });
await page.goto(URL_, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(4000);
const info = await page.evaluate(() => ({
  title: document.title,
  lang: document.documentElement.lang,
  bodyText: document.body.innerText.slice(0, 600),
  buttons: [...document.querySelectorAll("button")].map(b => b.innerText.trim()).filter(Boolean).slice(0, 20),
}));
await page.screenshot({ path: "shots/01-load.png" });
console.log(JSON.stringify({ info, errors: errors.slice(0, 10) }, null, 1));
await browser.close();
