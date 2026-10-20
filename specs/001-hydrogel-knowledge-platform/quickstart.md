# Quickstart & Validation

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # typecheck + lint + unit tests + static build (out/)
npm start            # serve the static build on :3000
```

Optional: `NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://… npm run build` to send enquiries.

## Validation scenarios
1. Home → "Calculate hydrogel" → Grapes, 2 acres, heavy soil → result shows range → "Request a
   quote" → contact form on Quote with message prefilled.
2. /products → filter Industrial → Sodium Polyacrylate → "Request SDS" → form preselected.
3. /products/compare-sap → select 3 → table aligns; deselect → 2 remain.
4. Press "/" anywhere → type "pomegranate" → Enter → crop page.
5. /partners/find-a-dealer → choose a state → empty state → "Ask Sarovar" → partner form prefilled.
6. Submit any form empty → errors listed, focus on first invalid; valid → Preview notice.
7. Resize to 360px → no horizontal scroll; open mobile menu, navigate with keyboard.
