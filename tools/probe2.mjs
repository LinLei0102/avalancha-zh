import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errs = [];
page.on("pageerror", e => errs.push("pageerror " + e.message));
page.on("console", m => { if (m.type() === "error") errs.push("console " + m.text().slice(0, 200)); });
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2500);
async function dump(tag) {
  const t = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync("shots/text-" + tag + ".txt", t);
  await page.screenshot({ path: "shots/step-" + tag + ".png" });
  return t.length;
}
await dump("01-start");
const clicked = await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find(x => /继续|开始|Continue|Play/.test(x.innerText));
  if (b) { b.click(); return b.innerText.trim(); }
  return null;
});
await page.waitForTimeout(2500);
await dump("02-main");
const ui = await page.evaluate(() => ({
  buttons: [...document.querySelectorAll("button")].map(b => (b.getAttribute("aria-label") || b.innerText || "").trim().replace(/\s+/g, " ")).filter(Boolean).slice(0, 60),
  tabs: [...document.querySelectorAll("[role=tab], nav a, nav button")].map(b => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter(Boolean).slice(0, 40),
}));
console.log(JSON.stringify({ clicked, errs: errs.slice(0, 8), ui }, null, 1));
await browser.close();
