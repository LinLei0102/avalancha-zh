import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.addInitScript((d) => {
  if (!localStorage.getItem("__seeded")) {
    localStorage.setItem("avalancha.guardado", d);
    localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true }));
    localStorage.setItem("__seeded", "1");
  }
}, data);
async function boot() {
  await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
  await page.waitForTimeout(2000);
}
const out = {};
await boot();
out.zh = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, sample: document.body.innerText.replace(/\s+/g, " ").slice(0, 120) }));
await page.evaluate(() => [...document.querySelectorAll("button,[role=button]")].find(e => /设置/.test(e.getAttribute("aria-label") || e.innerText || ""))?.click());
await page.waitForTimeout(700);
await page.evaluate(() => [...document.querySelectorAll("button,[role=button]")].find(e => (e.innerText || "").trim() === "游戏")?.click());
await page.waitForTimeout(600);
const clicked = await page.evaluate(() => { const el = [...document.querySelectorAll("[role=radio],button,[role=button]")].find(e => /English/.test(e.innerText || e.getAttribute("aria-label") || "")); if (el) { el.click(); return true; } return false; });
out.clickedEnglish = clicked;
await page.waitForTimeout(3500);
out.en = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, idioma: JSON.parse(localStorage.getItem("avalancha.ajustes") || "{}").idioma, sample: document.body.innerText.replace(/\s+/g, " ").slice(0, 160) }));
await page.evaluate(() => [...document.querySelectorAll("button,[role=button]")].find(e => /Settings/.test(e.getAttribute("aria-label") || e.innerText || ""))?.click());
await page.waitForTimeout(700);
await page.evaluate(() => [...document.querySelectorAll("button,[role=button]")].find(e => (e.innerText || "").trim() === "Game")?.click());
await page.waitForTimeout(600);
await page.evaluate(() => { const el = [...document.querySelectorAll("[role=radio],button,[role=button]")].find(e => /中文|Chinese/.test(e.innerText || e.getAttribute("aria-label") || "")); if (el) el.click(); });
await page.waitForTimeout(3500);
out.back = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, idioma: JSON.parse(localStorage.getItem("avalancha.ajustes") || "{}").idioma, sample: document.body.innerText.replace(/\s+/g, " ").slice(0, 160) }));
await page.screenshot({ path: "shots/lang-back-zh.png" });
console.log(JSON.stringify(out, null, 1));
await browser.close();
