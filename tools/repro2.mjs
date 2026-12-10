import { chromium } from "playwright-core";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
let errs = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 80)));
await page.goto("http://127.0.0.1:8931/import-endgame.html", { waitUntil: "load" });
await page.waitForTimeout(500);
await page.click("#go");
await page.waitForTimeout(3000);
const steps = [];
async function step(name, fn) { errs = []; await fn(); await page.waitForTimeout(1500); steps.push([name, errs.length, errs[0] || ""]); }
await step("continue", async () => { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => /继续|Continue/.test(b.innerText))?.click()); });
await step("dismiss", async () => { for (let i = 0; i < 4; i++) { await page.evaluate(() => [...document.querySelectorAll("button")].find(b => (b.innerText || "").trim() === "继续")?.click()); await page.waitForTimeout(400); } });
async function click(t) { await page.evaluate((tt) => { const els = [...document.querySelectorAll("button,[role=button],[role=tab]")]; const el = els.find(x => ((x.getAttribute("aria-label") || "") + x.innerText).replace(/\s/g, "").includes(tt)); if (el) el.click(); }, t); }
await step("open-settings", async () => { await click("设置"); });
await step("tab-save", async () => { await click("存档"); });
await step("tab-appearance", async () => { await click("外观"); });
await step("tab-keys", async () => { await click("操作"); });
await step("tab-credits", async () => { await click("制作名单"); });
await step("close-then-ach", async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(400); await page.keyboard.press("Escape"); await page.waitForTimeout(400); await click("成就"); });
await step("ach-secret", async () => { await click("秘密"); });
console.log(JSON.stringify(steps, null, 1));
await browser.close();
