# AI Email Marketing

> **EN:** Build automated drip sequences, newsletters, subject lines, and conversion CTAs | **VI:** Thiết kế chuỗi email chăm sóc tự động, bản tin và tiêu đề tăng tỷ lệ mở
> **Target Users / Đối tượng:** Marketers, E-commerce Brands / Đội Marketing, Chủ shop | **Group:** Global Bilingual | **Categories:** `Marketing, Writing, E-commerce`

Build automated drip sequences, newsletters, subject lines, and conversion CTAs. Thiết kế chuỗi email chăm sóc tự động, bản tin và tiêu đề tăng tỷ lệ mở.

---

## When to Use / Khi nào sử dụng

- Building automated lifecycle sequences: Welcome, Abandoned Cart, Post-Purchase, Onboarding, or Win-Back flows.
- Writing weekly or monthly newsletters, product launch announcements, or seasonal promo campaigns.
- Improving open rates and CTR through A/B subject lines, preview text pairing, and mobile-first formatting.
- Auditing existing emails for spam-trigger words, weak CTAs, or unclear value propositions.

## Workflow / Quy trình thực hiện

1. **Map the Lifecycle & Timing / Lập bản đồ vòng đời & lịch gửi**:
2. **Pair Subject Line + Preview Text / Ghép cặp Tiêu đề + Preview Text**:
3. **Structure for Mobile-First Scannability / Cấu trúc dễ đọc trên di động**:
4. **Apply Spam-Trigger & Deliverability Hygiene / Kiểm soát từ khóa tránh Spam**:
5. **Add Personalization & Fallback Tokens / Gắn biến cá nhân hóa & dự phòng**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-email-marketing/SKILL.md](./skills/ai-email-marketing/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-email-marketing/references/templates.md](./skills/ai-email-marketing/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-email-marketing.git
```

### Antigravity (Plugin)
Copy `ai-email-marketing/` into your plugins directory / Chép thư mục `ai-email-marketing/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-email-marketing\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-email-marketing/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-email-marketing/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-email-marketing/SKILL.md` and bilingual templates in `skills/ai-email-marketing/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Building automated lifecycle sequences: Welcome, Abandoned Cart, Post-Purchase, Onboarding, or Win-Back flows"*
- *"Writing weekly or monthly newsletters, product launch announcements, or seasonal promo campaigns"*
- *"Improving open rates and CTR through A/B subject lines, preview text pairing, and mobile-first formatting"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
