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
const t = await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find(x => /购买 琥珀/.test(x.getAttribute("aria-label") || "")); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
if (t) { await page.mouse.move(t.x, t.y); await page.waitForTimeout(1200); }
const txt = await page.evaluate(() => { const els = [...document.querySelectorAll("div")].filter(e => /下一级/.test(e.textContent || "") && (e.textContent || "").length < 160); return els.map(e => e.textContent.trim().replace(/\s+/g, " ")).slice(0, 3); });
if (t) await page.screenshot({ path: "shots/61-amber-tip.png", clip: { x: Math.max(0, t.x - 260), y: Math.max(0, t.y - 150), width: 420, height: 240 } });
console.log(JSON.stringify({ t, txt }, null, 1));
await browser.close();
