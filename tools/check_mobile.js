#!/usr/bin/env node
/* Overflow and bottom-nav overlap at 360, 390, and 430.
   Emulates an iPhone Safari user agent and an Android Chrome user agent.
   Usage: node tools/check_mobile.js http://127.0.0.1:8765
*/
const path = require("path");

let chromium;
try {
  chromium = require("playwright").chromium;
} catch (err) {
  chromium = require("playwright-core").chromium;
}

const base = process.argv[2] || "http://127.0.0.1:8765";
const pages = ["", "pickup.html", "schedule.html", "payment.html", "policies.html", "faq.html", "exception.html", "pod.html", "returns.html", "finish.html", "support.html"];
const widths = [360, 390, 430];
const agents = [
  {
    name: "ios-safari",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
  },
  {
    name: "android-chrome",
    userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
  }
];

(async function () {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
    headless: true
  });
  const problems = [];
  for (const agent of agents) {
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width: width, height: 844 },
        userAgent: agent.userAgent,
        isMobile: true,
        hasTouch: true
      });
      const page = await context.newPage();
      for (const name of pages) {
        const url = base.replace(/\/$/, "") + "/v3/" + name + (name.indexOf("?") >= 0 ? "&" : "?") + "lang=zh";
        await page.goto(url, { waitUntil: "load" });
        const result = await page.evaluate(function () {
          const tab = document.querySelector(".tabbar");
          const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
          if (!tab) return { overflow: overflow, overlap: [] };
          window.scrollTo(0, document.body.scrollHeight);
          const tr = tab.getBoundingClientRect();
          const overlap = [];
          document.querySelectorAll("a, button, .pager, .week-btn, .reminder, .footer").forEach(function (el) {
            if (tab.contains(el)) return;
            const r = el.getBoundingClientRect();
            if (r.width < 8 || r.height < 8) return;
            if (r.bottom > tr.top + 1 && r.top < tr.bottom - 1) overlap.push(el.className || el.tagName);
          });
          return { overflow: overflow, overlap: overlap.slice(0, 4) };
        });
        if (result.overflow || result.overlap.length) {
          problems.push(agent.name + " " + width + " " + (name || "index") + " overflow=" + result.overflow + " overlap=" + result.overlap.join(","));
        }
      }
      await context.close();
    }
  }
  await browser.close();
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log("ok — " + agents.length + " agents × " + widths.join("/") + " × " + pages.length + " v3 pages, no overflow and no bottom-nav overlap");
})().catch(function (err) {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
