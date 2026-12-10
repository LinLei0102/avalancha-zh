import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const base = JSON.parse(fs.readFileSync("save/live-save.json", "utf8"));
const variants = {
  A: (s) => { s.estado.energia = [1, 3]; return s; },
  B: (s) => { s.estado.energia = [3, 1]; return s; },
  C: (s) => { s.estado.energia = [1.5, 2]; return s; },
};
const results = {};
for (const [name, fn] of Object.entries(variants)) {
  const st = JSON.parse(JSON.stringify(base));
  fn(st);
  const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript((data) => { localStorage.setItem("avalancha.guardado", data); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh" })); }, JSON.stringify(st));
  await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
  await page.waitForTimeout(2000);
  results[name] = await page.evaluate(() => document.body.innerText.replace(/\s+/g, " ").slice(0, 200));
  await browser.close();
}
console.log(JSON.stringify(results, null, 1));
