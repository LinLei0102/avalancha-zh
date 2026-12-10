import { chromium } from "playwright-core";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errs = [];
page.on("pageerror", e => errs.push(e.message));
page.on("console", m => { if (m.type() === "error") errs.push(m.text().slice(0, 160)); });
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2500);
await page.screenshot({ path: "shots/40-final-start.png" });
const info = await page.evaluate(() => ({ title: document.title, lang: document.documentElement.lang, text: document.body.innerText.replace(/\s+/g, " ").slice(0, 180) }));
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click());
await page.waitForTimeout(1200);
for (let i = 0; i < 25; i++) { await page.mouse.click(640, 430); await page.waitForTimeout(90); }
await page.waitForTimeout(1200);
await page.screenshot({ path: "shots/41-final-play.png" });
console.log(JSON.stringify({ info, errs: errs.slice(0, 5) }, null, 1));
await browser.close();
