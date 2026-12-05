#!/usr/bin/env node
/* Every key in assets/content.js must exist in en, es, and zh. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "assets", "content.js");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file, "utf8"), ctx);
const content = ctx.window.DEL_CONTENT;
const errors = [];

function keys(node, prefix, out) {
  if (!node || typeof node !== "object") return;
  Object.keys(node).forEach(function (key) {
    const next = prefix ? prefix + "." + key : key;
    out.push(next);
    if (node[key] && typeof node[key] === "object") keys(node[key], next, out);
  });
}

function check(leftName, rightName) {
  const left = [];
  const right = [];
  keys(content[leftName], "", left);
  keys(content[rightName], "", right);
  const rightSet = new Set(right);
  const leftSet = new Set(left);
  left.forEach(function (key) {
    if (!rightSet.has(key)) errors.push(key + " missing in " + rightName);
  });
  right.forEach(function (key) {
    if (!leftSet.has(key)) errors.push(key + " missing in " + leftName);
  });
}

if (!content.en || !content.es || !content.zh) {
  console.error("content.js needs en, es, and zh");
  process.exit(1);
}
check("en", "es");
check("en", "zh");
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("ok — en/es/zh have the same " + (function () {
  const all = [];
  keys(content.en, "", all);
  return all.length;
})() + " keys");
