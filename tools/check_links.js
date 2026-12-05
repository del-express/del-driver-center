#!/usr/bin/env node
/* Internal files must exist. External http(s) links must respond. */
const fs = require("fs");
const path = require("path");
const http = require("http");
const https = require("https");
const vm = require("vm");

const root = path.join(__dirname, "..");
const errors = [];
const checked = new Set();

function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (entry) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "tmp-shots") return;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(html|js|css)$/.test(entry.name)) out.push(full);
  });
}

function add(fromAbs, href, followRelative) {
  if (!href || href.indexOf("#") === 0 || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0 || href.indexOf("sms:") === 0 || href.indexOf("data:") === 0) return;
  if (href.indexOf("javascript:") === 0) {
    errors.push(path.relative(root, fromAbs) + " javascript link");
    return;
  }
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return;
  if (/^https?:\/\//i.test(clean)) {
    if (/XXXX|YYYY|FORM_ID/.test(clean)) return;
    checked.add(clean);
    return;
  }
  if (!followRelative) return;
  const file = path.resolve(path.dirname(fromAbs), clean);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    errors.push(path.relative(root, fromAbs) + " missing " + href);
  }
}

const files = [];
walk(root, files);
files.forEach(function (file) {
  const text = fs.readFileSync(file, "utf8");
  const html = file.endsWith(".html");
  const re = /(?:href|src)\s*=\s*["']([^"']+)["']/g;
  let match;
  while ((match = re.exec(text))) add(file, match[1], html);
  const urls = text.match(/https?:\/\/[^"'\\\s)]+/g) || [];
  urls.forEach(function (url) { add(file, url, false); });
});

function request(url) {
  return new Promise(function (resolve) {
    const lib = url.indexOf("https:") === 0 ? https : http;
    const req = lib.request(url, { method: "GET", timeout: 15000, headers: { "user-agent": "del-driver-center-link-check" } }, function (res) {
      res.resume();
      resolve(res.statusCode || 0);
    });
    req.on("timeout", function () { req.destroy(); resolve(0); });
    req.on("error", function () { resolve(0); });
    req.end();
  });
}

(async function () {
  const unique = [...checked];
  for (const url of unique) {
    const status = await request(url);
    if (status < 200 || status >= 400) errors.push("external " + status + " " + url);
    else console.log("external " + status + " " + url);
  }
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  console.log("ok — internal files exist, " + unique.length + " external links responded");
})();
