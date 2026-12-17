import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
