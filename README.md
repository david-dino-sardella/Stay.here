# Stay

**Stay, presented by .here.** A white-label NFC/QR loyalty platform for local businesses.

A customer taps an NFC tag or scans a QR code at a business. The visit is recorded, their stamp card updates, and the business sees it on its own dashboard. Each business gets its own branded experience, such as **Stay x Dave**, powered by .here.

## How it works

- **Customers** join once, then tap or scan at each visit. They see a branded stamp card and rewards.
- **Businesses** get a dashboard with their own customers, visits, tags, staff and program rules.
- **Stay operator** (the platform owner) configures every business from one place and sells it as a ready-made system.

Every business is a tenant in one shared database. Goals, rewards, branding, language, timezone, tags and staff PINs are set per business. Data is isolated by `business_id` and Postgres Row Level Security.

## Surfaces

| Surface | Who uses it | Identity |
|---|---|---|
| Customer app | End customers | Themed per business, small "Powered by Stay" footer |
| Staff app | Business staff | Stay identity with the business logo and accent colour |
| Console | Stay operator | Stay identity |

## Stack

- Supabase: Postgres, Auth, Edge Functions (Deno/TypeScript)
- Static front-end, single generic page configured per business
- NFC/QR tags that open a business-specific link

## Edge Functions

All live in `supabase/functions/`.

| Function | Purpose |
|---|---|
| `join` | Returns a business's public config (GET) and enrols a customer (POST). Reuses an existing card instead of creating duplicates. |
| `visit` | Records a tap after checking the tag secret. Applies the business timezone and daily limit, and creates the reward at the goal. |
| `status` | Returns a card's visits, goal and rewards, so reopening a card shows the real progress. |
| `staff-login` | Per-business PIN login that returns a 12-hour signed token. |
| `staff-actions` | Staff lookup, manual visit and reward redemption, using that token. |

`join`, `visit` and `status` are public and protected by rate limiting. `visit` also checks the tag secret.

## Data model

`businesses`, `business_branding`, `programs`, `locations`, `tags`, `members`, `cards`, `visits`, `rewards`, `passes`, `campaigns`, `staff_users`, `rate_limits`.

Access control uses `platform_admins` and `business_members`. Row Level Security is enabled on every table.

## Configuration per business

A business is configured, not coded. The settings are:

- Program name, visits needed for a reward, reward text and validity
- Daily visit limit
- Birthday reward on or off
- Colours, logo, stamp icon, texts and language
- Join form fields, such as child label and age limit
- Timezone

## Local development

```bash
supabase login
supabase link --project-ref <your-project-ref>
supabase functions serve
```

Deploy a function:

```bash
supabase functions deploy <name> --no-verify-jwt
```

Never commit secrets. Tag secrets and the service-role key stay in Supabase.

## Status

Early build. The core backend works. A business dashboard, the operator console, wallet passes and a scheduled birthday-reward job are still to come.

## License

All rights reserved. Not open source.
