import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const data = fs.readFileSync("save/endgame-zh.json", "utf8");
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.addInitScript((d) => { localStorage.setItem("avalancha.guardado", d); localStorage.setItem("avalancha.ajustes", JSON.stringify({ idioma: "zh", notacion: "cientifica", volumen: 0, volEfectos: 0, volMusica: 0, bateria: true, calma: true, estadisticasElegidas: true })); }, data);
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(2200);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(2200);
const log = [];
async function shot(tag) {
  fs.writeFileSync("shots/sw-" + tag + ".txt", await page.evaluate(() => document.body.innerText));
  await page.screenshot({ path: "shots/sw-" + tag + ".png" });
}
async function esc() { await page.keyboard.press("Escape"); await page.waitForTimeout(450); await page.keyboard.press("Escape"); await page.waitForTimeout(450); }
async function click(txt, exact) {
  const ok = await page.evaluate(([t, ex]) => {
    const cands = [...document.querySelectorAll("button,[role=button],a,[role=tab]")];
    const norm = (e) => ((e.getAttribute("aria-label") || "") + " " + (e.innerText || "")).trim().replace(/\s+/g, " ");
    const el = ex ? cands.find(e => norm(e) === t) : cands.find(e => norm(e) === t) || cands.find(e => norm(e).includes(t));
    if (!el) return false;
    el.click(); return true;
  }, [txt, !!exact]);
  await page.waitForTimeout(650);
  return ok;
}
async function panel(tag, opener, subs) {
  await esc();
  const ok = await click(opener);
  log.push([tag, ok]);
  if (!ok) return;
  await shot(tag);
  if (subs) for (const s of subs) { const ok2 = await click(s); log.push([tag + "/" + s, ok2]); if (ok2) await shot(tag + "-" + s.replace(/[^\w\u4e00-\u9fa5]/g, "")); }
}
await esc(); await shot("main");
await panel("shop", "打开商店", ["连环崩", "变异"]);
await panel("settings", "设置", ["外观", "游戏", "存档", "操作", "制作名单"]);
await panel("stats", "统计");
await panel("ach", "成就");
await panel("help", "帮助", ["结晶", "火", "沙"]);
await panel("crystal", "晶体");
await panel("fire", "熔炼");
await panel("engine", "引擎");
await panel("auto", "自动化");
console.log(JSON.stringify(log));
await browser.close();
