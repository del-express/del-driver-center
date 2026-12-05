#!/usr/bin/env node
/* Confirm English and Spanish stay in lockstep, and config covers every step. */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = path.resolve(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/config.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/content.js"), "utf8"), ctx);

const cfg = ctx.window.DEL_CONFIG;
const content = ctx.window.DEL_CONTENT;
const errors = [];

function sig(block) {
  if (!block || typeof block !== "object") return { type: typeof block };
  const items = Array.isArray(block.items) ? block.items : null;
  return {
    type: block.type || "",
    id: block.id || "",
    tone: block.tone || "",
    diagram: !!block.diagram,
    hrefs: items
      ? items.filter((item) => item && typeof item === "object" && item.href).map((item) => item.href)
      : [],
    n: items ? items.length : 0,
    photo: block.photo ? "yes" : "",
  };
}

function walk(a, b, where, otherName) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
      errors.push(where + " length " + (a && a.length) + " vs " + (b && b.length));
      return;
    }
    a.forEach((item, i) => {
      if (item && typeof item === "object" && item.type) {
        const left = sig(item);
        const right = sig(b[i]);
        if (JSON.stringify(left) !== JSON.stringify(right)) {
          errors.push(where + "[" + i + "] " + JSON.stringify(left) + " != " + JSON.stringify(right));
        }
      } else if (item && typeof item === "object") {
        walk(item, b[i], where + "[" + i + "]", otherName);
      }
    });
    return;
  }
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return;
  const keysA = Object.keys(a).filter((key) => typeof a[key] === "object" && a[key] !== null);
  const keysB = Object.keys(b).filter((key) => typeof b[key] === "object" && b[key] !== null);
  const onlyA = keysA.filter((key) => !Object.prototype.hasOwnProperty.call(b, key));
  const onlyB = keysB.filter((key) => !Object.prototype.hasOwnProperty.call(a, key));
  onlyA.forEach((key) => errors.push("missing in " + otherName + ": " + where + "." + key));
  onlyB.forEach((key) => errors.push("missing in en: " + where + "." + key));
  keysA.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(b, key)) walk(a[key], b[key], where + "." + key, otherName);
  });
}

walk(content.en, content.es, "en/es", "es");
if (!content.zh) errors.push("missing zh");
else walk(content.en, content.zh, "en/zh", "zh");

const ids = new Set();
function collect(node) {
  if (!node || typeof node !== "object") return;
  if (node.id) ids.add(node.id);
  Object.keys(node).forEach((key) => collect(node[key]));
}
collect(content.en.pages);

const configured = new Set(Object.keys(cfg.steps || {}));
ids.forEach((id) => {
  if (!configured.has(id)) errors.push("step id not in config.steps: " + id);
});
configured.forEach((id) => {
  if (!ids.has(id)) errors.push("config.steps id unused in content: " + id);
});

if (cfg.paymentFormUrl !== "https://del-express.github.io/del-driver-payment-info/") {
  errors.push("paymentFormUrl changed from the official form");
}
if (cfg.paymentFormUrlEs !== "https://del-express.github.io/del-driver-payment-info/?lang=es") {
  errors.push("paymentFormUrlEs changed from the official Spanish form");
}
const blob = fs.readFileSync(path.join(root, "assets/content.js"), "utf8");
if (/\+1[\s.-]*\d{3}/.test(blob) || /\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/.test(blob)) {
  errors.push("a phone-number shape was found in content.js");
}

const pages = [
  "index.html", "schedule.html", "pickup.html", "returns.html", "pod.html", "missing.html",
  "unable-to-finish.html", "payment.html", "support.html", "signoff.html", "finish.html",
  "onboarding.html",
];
pages.forEach((file) => {
  if (!fs.existsSync(path.join(root, file))) errors.push("missing " + file);
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("ok — " + ids.size + " steps, en/es/zh structure matches, no contact numbers");
