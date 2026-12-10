import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
await page.addInitScript((d) => { if (!localStorage.getItem("__seeded")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__seeded", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1800);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click());
await page.waitForTimeout(1500);
for (let i = 0; i < 3; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(500); }
const target = await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find(x => /^购买 琥珀/.test(x.getAttribute("aria-label") || "")); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
if (target) { await page.mouse.move(target.x, target.y); await page.waitForTimeout(900); }
const tips = await page.evaluate(() => [...document.querySelectorAll("[role=tooltip], .tip, [class*=tip]")].map(e => e.innerText.trim().replace(/\s+/g, " ")).filter(Boolean).slice(0, 4));
const bodyHas = await page.evaluate(() => { const t = document.body.innerText; const i = t.indexOf("琥珀"); return t.slice(Math.max(0, i - 40), i + 220).replace(/\s+/g, " "); });
await page.screenshot({ path: "shots/60-amber-tooltip.png", clip: { x: 900, y: 60, width: 380, height: 200 } });
console.log(JSON.stringify({ tips, bodyHas }, null, 1));
await browser.close();
