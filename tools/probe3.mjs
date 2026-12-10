import { chromium } from "playwright-core";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(1500);
for (let i = 0; i < 60; i++) { await page.mouse.click(640, 400); await page.waitForTimeout(120); }
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const keys = Object.keys(localStorage);
  const out = {};
  for (const k of keys) out[k] = (localStorage.getItem(k) || "").slice(0, 400);
  return out;
});
console.log(JSON.stringify(info, null, 1).slice(0, 4000));
await browser.close();
