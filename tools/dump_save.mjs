import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://127.0.0.1:8931/", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click());
await page.waitForTimeout(1500);
for (let i = 0; i < 20; i++) { await page.mouse.click(640, 400); await page.waitForTimeout(100); }
await page.waitForTimeout(2000);
const raw = await page.evaluate(() => localStorage.getItem("avalancha.guardado"));
fs.writeFileSync("save/live-save.json", raw || "");
const parsed = JSON.parse(raw);
const shape = (v, d) => { if (d > 2) return typeof v; if (v === null) return "null"; if (Array.isArray(v)) return "[" + v.slice(0, 3).map(x => shape(x, d + 1)).join(",") + "]"; if (typeof v === "object") { const o = {}; for (const k of Object.keys(v).slice(0, 40)) o[k] = shape(v[k], d + 1); return o; } return typeof v; };
console.log("LEN", raw.length);
console.log(JSON.stringify(shape(parsed, 0)).slice(0, 3000));
await browser.close();
