import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
let errs = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 50)));
await page.addInitScript((d) => { if (!localStorage.getItem("__s8")) { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); localStorage.setItem("__s8", "1"); } }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1800);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续/.test(b.innerText))?.click());
await page.waitForTimeout(1200);
for (let i = 0; i < 4; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(400); }
const report = [];
async function clickText(t) { return page.evaluate((tt) => { const els = [...document.querySelectorAll("button,[role=button],[role=tab]")]; const el = els.find(x => ((x.getAttribute("aria-label") || "") + " " + (x.innerText || "")).replace(/\s+/g, " ").trim().startsWith(tt)) || els.find(x => ((x.getAttribute("aria-label") || "") + x.innerText).includes(tt)); if (!el) return false; el.click(); return true; }, t); }
async function run(label, actions) { errs = []; for (const a of actions) { await clickText(a); await page.waitForTimeout(700); } await page.waitForTimeout(600); report.push([label, errs.length, errs[0] || ""]); }
await run("helps", ["帮助", "03","02","09"]);
await page.keyboard.press("Escape"); await page.waitForTimeout(500);
await page.evaluate(() => { const el = [...document.querySelectorAll("button")].find(x => /^03 /.test((x.innerText || "").replace(/\s+/g, " ").trim())); if (el) el.click(); });
await page.waitForTimeout(700);
await page.screenshot({ path: "shots/80-help-colors.png" });
await page.keyboard.press("Escape"); await page.waitForTimeout(400);
await run("shop-mutaciones", ["打开商店", "变异"]);
await run("crystal-tabs", ["晶体"]);
await run("fire", ["熔炼"]);
await run("engine", ["引擎"]);
await run("automation", ["自动化"]);
await run("stats-tabs", ["统计", "数值", "层级", "崩落", "常规"]);
await run("ach-secrets", ["成就", "秘密"]);
await run("settings", ["设置", "外观", "游戏", "存档", "操作", "制作名单"]);
console.log(JSON.stringify(report, null, 1));
await browser.close();
