import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
let errs = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 120)));
await page.addInitScript((d) => { if (!localStorage.getItem("__s2")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__s2", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2000);
const steps = [];
async function step(name, fn) { errs = []; await fn(); await page.waitForTimeout(1200); steps.push([name, errs.length, errs[0] || ""]); }
await step("continue", async () => { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click()); });
await step("modal", async () => { for (let i = 0; i < 3; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(400); } });
async function clickTxt(t) { await page.evaluate((tt) => { const el = [...document.querySelectorAll("button,[role=button],[role=tab]")].find(x => ((x.getAttribute("aria-label") || "") + " " + (x.innerText || "")).trim().replace(/\s+/g, " ").replace(/\s/g, "") === tt.replace(/\s/g, "")) || [...document.querySelectorAll("button,[role=button],[role=tab]")].find(x => ((x.getAttribute("aria-label") || "") + (x.innerText || "")).includes(tt)); if (el) el.click(); }, t); }
for (const t of ["打开商店", "设置", "统计", "成就", "帮助", "晶体", "熔炼", "引擎", "自动化"]) {
  await step(t, async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(300); await page.keyboard.press("Escape"); await page.waitForTimeout(300); await clickTxt(t); });
}
console.log(JSON.stringify(steps, null, 1));
await browser.close();
