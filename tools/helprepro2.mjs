import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
let errs = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 60)));
await page.addInitScript((d) => { if (!localStorage.getItem("__s4")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__s4", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1800);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click());
await page.waitForTimeout(1200);
for (let i = 0; i < 4; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(400); }
await page.evaluate(() => [...document.querySelectorAll("button,[role=button]")].find(b => /帮助/.test((b.getAttribute("aria-label") || "") + b.innerText))?.click());
await page.waitForTimeout(900);
const out = [];
for (let layer = 0; layer < 3; layer++) {
  const tabs = await page.evaluate(() => [...document.querySelectorAll("[role=tab]")].map(e => (e.innerText || "").trim()).filter(Boolean));
  if (tabs[layer]) { await page.evaluate((t) => { const el = [...document.querySelectorAll("[role=tab]")].find(x => (x.innerText || "").trim() === t); if (el) el.click(); }, tabs[layer]); await page.waitForTimeout(600); }
  const rows = await page.evaluate(() => [...document.querySelectorAll("button")].map(e => (e.innerText || "").replace(/\s+/g, " ").trim()).filter(t => /^\d{2} /.test(t)).slice(0, 12));
  for (const row of rows) {
    errs = [];
    const ok = await page.evaluate((t) => { const el = [...document.querySelectorAll("button")].find(x => (x.innerText || "").replace(/\s+/g, " ").trim() === t); if (!el) return false; el.click(); return true; }, row);
    await page.waitForTimeout(450);
    out.push([layer, row.slice(0, 20), ok, errs.length, errs[0] || ""]);
  }
}
console.log(JSON.stringify({ bad: out.filter(o => o[3] > 0), total: out.length }, null, 1));
await browser.close();
