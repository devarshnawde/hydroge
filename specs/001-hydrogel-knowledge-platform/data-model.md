# Data Model

All entities are TypeScript types in `src/content/types.ts`.

| Entity | Key fields | Notes |
|---|---|---|
| Product | `slug`, `name`, `shortName`, `chemistry`, `grade`, `sectors[]`, `forms[]`, `summary`, `highlights[]`, `specs[] {label, value, note?}`, `applications[]`, `usage[]`, `considerations[]`, `documents[]`, `biodegradable` | `specs` are indicative class values |
| Sector (Application) | `slug`, `name`, `audience`, `summary`, `topics[] {title, body}`, `products[]` | 5 sectors |
| Crop | `slug`, `name`, `group`, `summary`, `waterStress`, `timing[]`, `method[]`, `dosageProfile` | links to calculator `?use=` |
| DosageProfile | `id`, `label`, `basis: "area" \| "plant"`, `min`, `max`, `unit` | kg/acre or g/plant |
| Article | `slug`, `title`, `summary`, `readingMinutes`, `sections[] {id, heading, body[]}`, `related[]` | Knowledge Centre |
| GlossaryTerm | `term`, `definition` | |
| Faq | `q`, `a`, `topic` | |
| DocumentEntry | `type: TDS\|COA\|SDS`, `product`, `title`, `status: "on-request"` | no files fabricated |
| Video | `id`, `title`, `category`, `language`, `youtubeId` | empty until supplied |
| Dealer | `name`, `state`, `district`, `phone` | empty until supplied |
| Enquiry | see contracts/enquiry.md | |

State transitions — Enquiry form: `idle → validating → (invalid | submitting) → (sent | preview | error)`; `error → submitting` on retry.
