---
name: ai-email-marketing
description: "Build automated drip sequences, newsletters, subject lines, and conversion CTAs. / Thiết kế chuỗi email chăm sóc tự động, bản tin và tiêu đề tăng tỷ lệ mở."
metadata:
  title: "AI Email Marketing"
  group: "Global Bilingual"
  target_users: "Marketers, E-commerce Brands / Đội Marketing, Chủ shop"
  menu_categories:
    - "Marketing"
    - "Writing"
    - "E-commerce"
  version: "1.0.0"
---

# AI Email Marketing

Design high-converting lifecycle email flows, newsletters, and subject-line experiments tailored to your audience and funnel stage.
Thiết kế chuỗi email chăm sóc theo vòng đời khách hàng, bản tin định kỳ và tiêu đề tối ưu tỷ lệ mở, nhấp và chuyển đổi.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Building automated lifecycle sequences: Welcome, Abandoned Cart, Post-Purchase, Onboarding, or Win-Back flows.
  (Xây dựng chuỗi email tự động: Chào mừng, Giỏ hàng bị bỏ quên, Sau mua hàng, Hướng dẫn sử dụng, hoặc Kéo lại khách cũ.)
- Writing weekly or monthly newsletters, product launch announcements, or seasonal promo campaigns.
  (Viết bản tin định kỳ, email ra mắt sản phẩm mới hoặc chiến dịch khuyến mãi theo mùa.)
- Improving open rates and CTR through A/B subject lines, preview text pairing, and mobile-first formatting.
  (Cải thiện tỷ lệ mở và tỷ lệ nhấp bằng cách thử nghiệm A/B tiêu đề, văn bản xem trước và bố cục ưu tiên di động.)
- Auditing existing emails for spam-trigger words, weak CTAs, or unclear value propositions.
  (Rà soát email hiện có để loại bỏ từ khóa dễ vào mục spam, CTA mờ nhạt hoặc thông điệp thiếu rõ ràng.)

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Ask only for missing essentials; apply smart defaults when the user provides a brief prompt:

1. **Flow or Campaign Type / Loại chiến dịch**: Welcome, Abandoned Cart, Post-Purchase, Win-Back, or Newsletter.
   - *Default*: 3-email Welcome or Abandoned Cart sequence if unspecified.
2. **Product, Offer & Audience / Sản phẩm, ưu đãi & tệp khách**: What is being sold, price tier, and main pain point.
   - *Default*: Infer from product description; ask 1 clarifying question only if completely blank.
3. **Conversion Goal & CTA / Mục tiêu chuyển đổi**: Purchase, checkout completion, demo booking, reply, or content read.
   - *Default*: Single primary CTA per email.
4. **Brand Tone & Language / Giọng điệu & ngôn ngữ**: Formal, warm-conversational, urgent, or educational (EN / VI).
   - *Default*: Match the user's prompt language with a clear, customer-centric tone.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Map the Lifecycle & Timing / Lập bản đồ vòng đời & lịch gửi**:
   - Define sequence length, trigger event, and send delays based on the flow type:
     - **Welcome Flow**: Immediate (deliver promised lead magnet/code) -> +48h (brand story + bestsellers) -> +5d (social proof + urgency).
     - **Abandoned Cart**: +1h (helpful reminder, zero discount) -> +24h (objection handling + reviews) -> +72h (time-bound incentive or free shipping).
     - **Post-Purchase**: Immediate (order confirmation + what to expect) -> +3d (usage tips / care guide) -> +14d (review request or cross-sell).
     - **Win-Back**: +30d (we miss you + what is new) -> +45d (exclusive comeback offer) -> +60d (sunset / preference check).
2. **Pair Subject Line + Preview Text / Ghép cặp Tiêu đề + Preview Text**:
   - Write 2-3 A/B subject line variants (35-50 characters for mobile) paired with complementary preview text (40-90 characters) that extends curiosity rather than repeating the subject line.
   - Mix angles: curiosity, direct benefit, social proof, or personalized urgency.
3. **Structure for Mobile-First Scannability / Cấu trúc dễ đọc trên di động**:
   - Open with a 1-2 line hook addressing the reader's immediate context.
   - Keep paragraphs to 1-3 short sentences, use scannable bullet points for benefits, and place one unmistakable primary CTA button above the scroll fold plus a secondary text link if needed.
   - Use bolding sparingly to anchor key takeaways for skimmers.
4. **Apply Spam-Trigger & Deliverability Hygiene / Kiểm soát từ khóa tránh Spam**:
   - Avoid all-caps, excessive exclamation marks, deceptive "Re:" or "Fwd:" prefixes, and spammy phrasing ("FREE!!!", "Act now or lose forever", "100% guaranteed", "Make money fast").
   - Balance copy with a clear plain-text fallback feel and include an explicit unsubscribe or preference reminder.
5. **Add Personalization & Fallback Tokens / Gắn biến cá nhân hóa & dự phòng**:
   - Use merge tags with safe fallbacks (e.g., `{{first_name | there}}`, `{{product_name}}`) and clear `[CTA_LINK]` placeholders so nothing breaks when a field is empty.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present the deliverable in this clean, ready-to-paste structure:

- **Sequence Overview Table**: Email #, Trigger/Delay, Goal, Key Angle, Primary CTA.
- **Per-Email Package**:
  - **Subject Line A / B** + **Preview Text**
  - **Hero / Opening Hook** (1-2 lines)
  - **Body Copy** (Value/Proof, Objection Handling or Urgency, Primary CTA Button)
  - **P.S. Line** (optional trust builder, reply prompt, or secondary nudge)
- **KPI & Testing Notes**: Target open/click focus, list segmentation tip, and what A/B variable to isolate first.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before delivering, verify every item:

- [ ] Each email has one clear goal and one primary CTA (no competing links or scattered asks).
- [ ] Subject lines are under 50 characters and paired with non-redundant preview text (40-90 characters).
- [ ] Mobile scannability checked: short paragraphs (1-3 lines), generous whitespace, and clear visual hierarchy.
- [ ] Zero spam-trigger phrases, excessive caps, deceptive prefixes, or misleading urgency.
- [ ] Merge tags include safe fallbacks (e.g., `{{first_name | there}}`) and all links/offers match the user's stated terms.
- [ ] Tone stays consistent across all emails in the sequence while adapting naturally to trigger timing.
- [ ] Both English and Vietnamese conventions (xưng hô, natural phrasing) are respected when writing bilingually.
- [ ] Ready-to-use EN and VI examples reviewed against [references/templates.md](./references/templates.md).

### Quick Guardrails / Lưu ý vận hành
- Never fabricate customer testimonials, discount percentages, or stock-scarcity claims not supplied by the user.
- If the user asks for a single newsletter, deliver 2 subject-line options, 1 preview text, and 1 complete scannable draft without unnecessary bloat.
- Keep promotional and transactional expectations clear: never disguise a promo blast as a shipping alert or order receipt.
- For Vietnamese e-commerce audiences, clarify payment/delivery reassurance (COD, freeship threshold, fast exchange) when relevant to cart recovery.
- Always separate above-the-fold hook, value proof, and CTA visually with line breaks so readers on 375px mobile screens can scan in under 5 seconds.
- When delivering multi-email sequences, explicitly note the suppression rule (e.g., exit Abandoned Cart flow immediately upon checkout completion).
- Keep image-to-text ratio balanced (at least 60% live HTML text) so emails still persuade even when images are blocked by default.
- Avoid stacking multiple discounts in consecutive emails unless the user explicitly runs a tiered flash-sale calendar.
- When writing subject lines, place the primary benefit or curiosity hook in the first 30 characters so it never truncates awkwardly on iOS or Android lock screens.
- End every lifecycle sequence with a clear next step: either move buyers into a Post-Purchase VIP flow or tag non-openers for a clean sunset check.
