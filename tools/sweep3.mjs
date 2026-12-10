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
await page.evaluate(() => { const el = [...document.querySelectorAll("button,[role=button]")].find(x => ((x.getAttribute("aria-label") || "") + " " + (x.innerText || "")).trim() === "结晶"); if (el) el.click(); });
await page.waitForTimeout(1500);
await page.screenshot({ path: "shots/30-crystal-layer.png" });
const tabs = await page.evaluate(() => [...document.querySelectorAll("[role=tab]")].map(e => (e.innerText || "").trim()).filter(Boolean));
console.log("CRYSTAL TABS", JSON.stringify(tabs));
const dumpAll = [];
for (const t of tabs) {
  await page.evaluate((tt) => { const el = [...document.querySelectorAll("[role=tab]")].find(x => (x.innerText || "").trim() === tt); if (el) el.click(); }, t);
  await page.waitForTimeout(500);
  const txt = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync("shots/cl-" + t.replace(/[^\w\u4e00-\u9fa5]/g, "") + ".txt", txt);
  dumpAll.push(t);
}
console.log("DUMPED", JSON.stringify(dumpAll));
await browser.close();
