#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-email-marketing",
  "title": "AI Email Marketing - Build automated drip sequences, newsletters, subject lines, and conversion CTAs | Thiết kế chuỗi email chăm sóc tự động, bản tin và tiêu đề tăng tỷ lệ mở",
  "description": "Build automated drip sequences, newsletters, subject lines, and conversion CTAs. Thiết kế chuỗi email chăm sóc tự động, bản tin và tiêu đề tăng tỷ lệ mở. Target: Marketers, E-commerce Brands / Đội Marketing, Chủ shop.",
  "prompts": [
    "Building automated lifecycle sequences: Welcome, Abandoned Cart, Post-Purchase, Onboarding, or Win-Back flows",
    "Writing weekly or monthly newsletters, product launch announcements, or seasonal promo campaigns",
    "Improving open rates and CTR through A/B subject lines, preview text pairing, and mobile-first formatting"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
