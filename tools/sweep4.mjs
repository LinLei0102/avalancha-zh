import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
await page.addInitScript((d) => { if (!localStorage.getItem("__seeded")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__seeded", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1800);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(1200);
for (let i = 0; i < 3; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(600); }
const navs = await page.evaluate(() => [...document.querySelectorAll("button,[role=button],a")].map(e => { const r = e.getBoundingClientRect(); return { t: (e.getAttribute("aria-label") || e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 16), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width) }; }).filter(o => o.x < 130 && o.y > 150 && o.y < 700 && o.t));
console.log("LEFTNAV", JSON.stringify(navs));
const out = [];
for (const n of navs) {
  await page.mouse.click(n.x + 20, n.y + 12);
  await page.waitForTimeout(900);
  const txt = await page.evaluate(() => document.body.innerText);
  const tag = "layer-" + n.t.replace(/[^\w\u4e00-\u9fa5]/g, "");
  fs.writeFileSync("shots/" + tag + ".txt", txt);
  await page.screenshot({ path: "shots/" + tag + ".png" });
  out.push([n.t, txt.length]);
}
console.log("LAYERS", JSON.stringify(out));
await browser.close();
