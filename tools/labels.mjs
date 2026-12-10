import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.addInitScript((d) => { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2200);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(2500);
const labels = await page.evaluate(() => {
  const arr = [...document.querySelectorAll("[aria-label]")].map(e => ({ tag: e.tagName, label: e.getAttribute("aria-label"), text: (e.innerText || "").trim().slice(0, 24) }));
  return arr.slice(0, 120);
});
fs.writeFileSync("shots/text-main-endgame.txt", await page.evaluate(() => document.body.innerText));
await page.screenshot({ path: "shots/11-main-endgame.png" });
console.log(JSON.stringify(labels, null, 1).slice(0, 5000));
await browser.close();
