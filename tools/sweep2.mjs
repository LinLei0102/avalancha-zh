import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
await page.addInitScript((d) => { if (!localStorage.getItem("__seeded")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__seeded", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2000);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(2000);
const tabs = [];
async function open(label) {
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await page.evaluate((t) => { const el = [...document.querySelectorAll("button,[role=button]")].find(x => ((x.getAttribute("aria-label") || "") + " " + (x.innerText || "")).trim().replace(/\s+/g, " ") === t) || [...document.querySelectorAll("button,[role=button]")].find(x => ((x.getAttribute("aria-label") || "") + (x.innerText || "")).includes(t)); if (el) el.click(); }, label);
  await page.waitForTimeout(700);
}
async function dump(tag) {
  fs.writeFileSync("shots/x-" + tag + ".txt", await page.evaluate(() => document.body.innerText));
  await page.screenshot({ path: "shots/x-" + tag + ".png" });
}
await open("晶体");
const tabNames = await page.evaluate(() => [...document.querySelectorAll("[role=tab],button")].map(e => (e.innerText || "").trim().replace(/\s+/g, " ")).filter(t => t && t.length < 8));
console.log("TABS", JSON.stringify([...new Set(tabNames)].slice(0, 30)));
for (const t of [...new Set(tabNames)]) {
  const ok = await page.evaluate((tt) => { const el = [...document.querySelectorAll("[role=tab],button")].find(x => (x.innerText || "").trim() === tt); if (el) { el.click(); return true; } return false; }, t);
  if (ok) { await page.waitForTimeout(500); await dump("crystal-" + t.replace(/[^\w\u4e00-\u9fa5]/g, "")); tabs.push(t); }
}
console.log("OPENED", JSON.stringify(tabs));
await browser.close();
