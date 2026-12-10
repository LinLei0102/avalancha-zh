import { chromium } from "playwright-core";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
const errs = []; const bad = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 80)));
page.on("response", r => { if (r.status() >= 400) bad.push(r.status() + " " + r.url().slice(-50)); });
await page.goto("https://linlei0102.github.io/avalancha-zh/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(3000);
const start = await page.evaluate(() => ({ title: document.title, lang: document.documentElement.lang, text: document.body.innerText.replace(/\s+/g, " ").slice(0, 90) }));
await page.screenshot({ path: "shots/90-live-start.png" });
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click());
await page.waitForTimeout(2500);
for (let i = 0; i < 20; i++) { await page.mouse.click(640, 430); await page.waitForTimeout(110); }
await page.waitForTimeout(1500);
await page.screenshot({ path: "shots/91-live-play.png" });
const play = await page.evaluate(() => document.body.innerText.replace(/\s+/g, " ").slice(0, 120));
console.log(JSON.stringify({ start, play, errs: errs.slice(0, 4), bad: bad.slice(0, 6) }, null, 1));
await browser.close();
