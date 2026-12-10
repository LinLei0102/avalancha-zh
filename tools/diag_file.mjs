import { chromium } from "playwright-core";
import fs from "node:fs";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--mute-audio", "--allow-file-access-from-files"] });
const results = {};
for (const [name, url] of [["file", "file:///D:/自制产物/Avalancha 汉化/docs/index.html"]]) {
  const page = await browser.newPage({ viewport: { width: 900, height: 620 } });
  const errs = [];
  page.on("pageerror", e => errs.push("pageerror: " + e.message.slice(0, 160)));
  page.on("console", m => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 160)); });
  page.on("requestfailed", r => errs.push("reqfail: " + r.url().slice(-60) + " " + (r.failure()?.errorText || "")));
  await page.goto(url, { waitUntil: "load" }).catch(e => errs.push("goto: " + e.message.slice(0, 120)));
  await page.waitForTimeout(2500);
  results[name] = { errs: errs.slice(0, 8), body: await page.evaluate(() => document.body.innerText.slice(0, 200)), html: await page.evaluate(() => document.getElementById("app") ? document.getElementById("app").innerHTML.slice(0, 200) : "no-app") };
  await page.screenshot({ path: "shots/50-" + name + ".png" });
  await page.close();
}
console.log(JSON.stringify(results, null, 1));
await browser.close();
