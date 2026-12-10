import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
const errs = [];
page.on("pageerror", e => errs.push("pageerror " + e.message));
await page.addInitScript((d) => { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2500);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(3000);
await page.screenshot({ path: "shots/10-endgame.png" });
const info = await page.evaluate(() => ({
  text: document.body.innerText.replace(/\n{2,}/g, "\n").slice(0, 1500),
  clickable: [...document.querySelectorAll("button,[role=button],a")].map(b => ({ t: (b.getAttribute("aria-label") || b.innerText || "").trim().replace(/\s+/g, " ").slice(0, 30) })).filter(x => x.t).slice(0, 60),
}));
console.log(JSON.stringify({ errs: errs.slice(0, 5), info }, null, 1).slice(0, 4000));
await browser.close();
