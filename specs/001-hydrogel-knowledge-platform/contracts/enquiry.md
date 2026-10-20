# Contract: Enquiry submission

`POST ${NEXT_PUBLIC_ENQUIRY_ENDPOINT}` — `Content-Type: application/json`

```json
{
  "reference": "SH-20261020-4F7K",
  "type": "general | technical | quote | bulk-oem | field-trial | partner | support",
  "name": "string (2–80)",
  "phone": "string — Indian mobile, 10 digits, optional +91",
  "email": "string | empty (required for bulk-oem, partner)",
  "organisation": "string | empty",
  "state": "Indian state/UT name",
  "district": "string | empty",
  "message": "string (10–2000)",
  "fields": { "product": "potassium-polyacrylate", "quantity": "500 kg", "...": "type-specific" },
  "consent": true,
  "source": "/products/sodium-polyacrylate/",
  "submittedAt": "ISO-8601"
}
```

Responses: any `2xx` → `sent`; non-2xx or network error/timeout (15 s) → `error` (inputs kept).
Endpoint unset → no request; UI shows `preview` (not transmitted) with copyable summary.
Server-side validation, spam protection and storage are the receiving service's responsibility.
