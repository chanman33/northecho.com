# North Echo style guide

Dec 6, 2026

This guide records the live site: a light, institutional financing firm, with dedicated compute kept on its own page. Tokens in `app/globals.css` are the source of truth. Use those CSS variables, or the Tailwind names mapped to them. Do not hard-code hex values in components.

The site is light-first. Do not ship a dark default. A dark mode is out of scope.

When something is not covered here, choose the quieter option: less color, more white space, thinner lines.

## 1. What the site is

North Echo is an investment firm focused on the compute infrastructure behind AI. The homepage is that firm. It works across three areas:

- **Equity and co-investment.** We invest alongside partners in the computer hardware and infrastructure that powers AI.
- **Private credit.** We arrange loans backed by that hardware and the rental income it earns.
- **Advisory.** We help investors and companies that buy or sell computing power with pricing, sourcing and financing.

Dedicated compute is a separate page at `/capacity`. It keeps its own copy: fleets, deployments, and a capacity request. Do not rewrite that page into the financing voice, and do not put financing copy on it except the shared chrome.

Say **compute infrastructure**, not “computing infrastructure.”

The monthly publication is a **report**, not a note. Its name is State of Compute.

## 2. Voice

Plain and specific. Sentence case for headings, buttons, and navigation. Eyebrows are the exception: they are uppercase.

No hype words: revolutionary, cutting-edge, next-gen, unlock, supercharge. No em-dash asides. Use commas, colons, or a new sentence. Prefer a fact to an adjective.

Do not invent figures, dates, charts, or a reply-time promise. If a number is not already on the page, leave it off.

## 3. Information architecture

| Route | Role | Primary action |
| --- | --- | --- |
| `/` | Financing firm: three areas, the monthly report, a conversation | Start a conversation, `mailto:invest@northecho.com` |
| `/capacity` | Dedicated compute, original copy, current visual system | Reserve capacity, then the request form. Header button: Request capacity |
| `/?audience=capacity` | Redirects to `/capacity` | |
| `/?audience=capital` | Stays on `/` | |

Homepage sections, in order:

1. Hero. Eyebrow “Investment firm.” Headline “Financing for the compute infrastructure behind AI.” The firm sentence. One button. No email address in the hero.
2. Financing (`#financing`). Eyebrow “Three areas.” Heading “Equity, credit, and advisory.” The three descriptions, stacked, separated by rules.
3. Research (`#research`). A stone callout. Eyebrow “Monthly research.” Heading “State of Compute.” “A monthly report on compute infrastructure and how it is financed.” Button: Request the report.
4. Next step (`#next`). “Tell us which area you want to discuss.” The button again, and here the address `invest@northecho.com` is visible.

Capacity page sections, in order:

1. Hero. Eyebrow “Dedicated compute.” “Compute operations, simplified.” The two short lines about deploying the cluster and bare metal. Button: Reserve capacity.
2. Hardware (`#hardware`). “01 · NVIDIA fleets.” “Bare-metal NVIDIA fleets.” The fleet carousel.
3. Deployments (`#deployments`). “02 · Deployments.” “Scoped to your workload.” Four cards: Scope, Procure, Install, Operate.
4. Request (`#capacity`). Eyebrow “Capacity.” “Reserve capacity.” “Tell us what you need.” The form, which opens a message to `compute@northecho.com`.

Shared chrome:

- Header links: Research and Financing from 768px up, Capacity at every width. Capacity is underlined when that page is current.
- Header button from 768px up: “Start a conversation” on the homepage, “Request capacity” on `/capacity`.
- One footer on both pages. See section 6.

## 4. Color

Warm paper, near-black text, deep harbor blue. Sky is a chart and decoration color only. It is never used for text, links, or buttons.

| Token | Hex | Tailwind | Use | Never use for |
| --- | --- | --- | --- | --- |
| `--ne-paper` | `#F7F6F3` | `paper` | Page background | Text |
| `--ne-white` | `#FFFFFF` | `white` | Cards, tables, fields | Full-page background |
| `--ne-ink` | `#14161A` | `ink` | Body, table text, H2 and H3 | Full-page or section backgrounds |
| `--ne-harbor` | `#1F4E79` | `harbor` | H1, links, buttons, the short rule, footer | Large body-text blocks |
| `--ne-harbor-deep` | `#16395A` | `harbor-deep` | Link and button hover | Backgrounds |
| `--ne-sky` | `#6CABE0` | `sky` | The reflection in the logo, chart series, thin decorative accents | Text, links, buttons |
| `--ne-stone` | `#E7E4DE` | `stone` | Callouts, table headers, secondary-button hover | Text |
| `--ne-slate` | `#5F6368` | `slate` | Eyebrows, captions, metadata | Headings |
| `--ne-rule` | `#D9D9D6` | `rule` | Borders, dividers, gridlines | Text |
| `--ne-up` | `#3A7D5C` | `up` | Positive signed numbers | Decoration or buttons |
| `--ne-down` | `#B24C3F` | `down` | Negative numbers, errors | Decoration |

Approved text pairings:

| Text | On paper | On white | On stone | On harbor |
| --- | --- | --- | --- | --- |
| Ink | Yes | Yes | Yes | No |
| Harbor | Yes | Yes | Yes | n/a |
| Slate | Yes | Yes | Yes, body size is tight; prefer captions | No |
| Up / down | Yes | Yes | Large text only | No |
| Paper / white | n/a | n/a | n/a | Yes |
| Sky | No | No | No | Large text only, and still avoid it |

Rules:

- Backgrounds are paper or white. Harbor is a background only for the footer. One harbor band per page.
- No full-page black or near-black sections.
- Up and down are for data only, and always with a sign or an arrow.
- No gradients, glows, or neon.

Chart series, when a chart is added: harbor, sky, slate, then `#9AA0A6`. Paper or white background, no chart border, horizontal gridlines in `--ne-rule` only. Direct labels over legends. No 3D, no gradients.

## 5. Typography

Georgia for headlines. Calibri for everything else, with Carlito loaded from Google Fonts so machines without Calibri still match. Do not load Inter, Source Sans, Source Serif, or Aptos.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Carlito:wght@400;700&display=swap" rel="stylesheet">
```

Stacks, already set on `:root`:

- `--ne-font-serif`: Georgia, "Times New Roman", serif
- `--ne-font-sans`: Calibri, Carlito, "Segoe UI", Arial, sans-serif

Two weights only: regular (400) and bold (700).

| Style | Font | Size | Line height | Color | Weight |
| --- | --- | --- | --- | --- | --- |
| H1 | Georgia | 48px / 34px below 768px | 1.15 | Harbor | Bold |
| H2 | Georgia | 32px / 26px | 1.2 | Ink | Bold |
| H3 | Georgia | 22px / 20px | 1.3 | Ink | Regular |
| Eyebrow | Calibri | 13px | 1.4 | Slate | Bold, uppercase, tracking 0.08em |
| Lead | Calibri | 20px / 18px | 1.55 | Ink | Regular |
| Body | Calibri | 17px / 16px | 1.55 | Ink | Regular |
| Caption | Calibri | 14px | 1.5 | Slate, or paper on the footer | Regular |
| Nav link | Calibri | 15px | | Ink, harbor when active | Bold |
| Button | Calibri | 16px | | Paper on harbor, or harbor on a secondary button | Bold |
| Stat, if added | Georgia | 40px / 32px | 1.1 | Harbor | Bold, tabular figures |

Long copy stays within 720px (`max-w-prose`). Headlines that should wrap with the paragraph use the same measure. Numbers in tables and specs use `tabular-nums`.

## 6. Layout

Spacing scale, and only this scale, except where a component spec names another size: 4, 8, 16, 24, 32, 48, 64, 96, 128px.

Documented exceptions: 72px header, 15px nav, 12px by 20px button padding, 2px rules and focus rings.

- Page container: 1200px (`max-w-container`), 24px side padding.
- Section padding: 64px below 768px, 96px from 768px up.
- Hero padding: 96px, then 128px from 768px up.
- Columns: 12-column thinking, 24px gutters. One column below 768px.
- Radius: 4px on buttons, inputs, cards, and callouts. No pills.
- Shadow: none, except tooltips, which may use `0 1px 2px rgba(20, 22, 26, 0.06)`.
- Breakpoints in use: 768px (`md`) and 1024px (`lg`). The scale 480, 768, 1024, 1280 remains the one to design against.
- A section opens with a 40px by 2px harbor rule, then an eyebrow, then the heading.
- Separate regions with a 1px `--ne-rule` line and white space, not with boxes.
- Anchor targets use `scroll-mt-[72px]` so the sticky header does not cover them.
- The page shell is a column flex with `min-h-screen`, so a short page still puts the footer at the bottom of the viewport.

## 7. Components

### Header

Paper background, 1px rule on the bottom, 72px tall, sticky, opaque. No blur and no transparency.

Horizontal color logo at the left, linking home, displayed at 32px tall. Links: Calibri bold 15px ink. Hover and current: harbor, with a 2px harbor underline, 3px offset. Research and Financing are hidden below 768px. Capacity stays visible and is the current item on `/capacity`.

One primary button at the right, hidden below 768px.

### Logo

Use the official SVG lockups. Do not retype the name in Georgia.

The header uses the horizontal color file (`/header-logo-color.svg`) on paper: harbor-deep peak, sky reflection, ink wordmark. The footer uses the reversed file (`/header-logo-reversed.svg`) on harbor: white peak and wordmark, sky reflection. Display height is 32px, which stays above the 100px minimum width. Do not stretch it, recolor it, or substitute the wordmark-only file.

### Primary button

Harbor background, paper text, Calibri bold 16px, 12px vertical and 20px horizontal padding, 4px radius. Hover: harbor-deep, text stays paper. No underline. Focus: the global 2px harbor outline, 2px offset.

### Secondary button

Transparent, 1px harbor border, harbor text. Hover: stone background. Used for small controls such as carousel arrows.

### Text link

Harbor, 1px underline, 3px offset. Hover: harbor-deep. Never sky. Nav links are not underlined until hover or current.

### Eyebrow

13px, bold, uppercase, tracking 0.08em, slate. Class: `eyebrow`.

### Section rule

A 40 by 2px harbor bar (`h-0.5 w-10 bg-harbor`) sitting 16px above the eyebrow.

### Area list

The three financing areas are not cards. They are a single column, max 720px, with a rule above and below each item. H3 title, then the description. Keep the three sentences in section 1 word for word.

### Callout

Stone background, 4px harbor left border, 4px radius, 24px horizontal and 48px vertical padding. Ink text. The monthly report uses this, and it is capped at 720px so the band does not stretch empty across the page. The capacity request uses the same callout at the container width, because the form sits inside it.

### Card

White, 1px rule, 4px radius, 24px padding, no shadow. Optional eyebrow, then an H3, then body. Used for the four deployment steps.

### Form

White fields, 1px rule border, 4px radius, 16px horizontal and 8px vertical padding. Focus border turns harbor, and the global focus ring remains. Labels sit above the field: Calibri bold 14px, ink, sentence case. Error text, when added, is `--ne-down` plus an icon. The capacity form submits by opening a message to `compute@northecho.com`.

### Table

White background, 4px radius, 1px rule. Header row is stone with bold ink text. Rows separated by 1px rules, no zebra stripes. Numbers right-aligned and tabular. First column stays left-aligned. A source line, if the table has one, is slate 14px under the table.

### Footer

The one harbor band. Reversed horizontal logo, paper links, paper caption. Links: Research, Financing, Capacity, and `invest@northecho.com` (underlined). Focus rings inside the footer are paper, so they stay visible on harbor.

Disclaimer, both pages, word for word:

> North Echo is an investment firm focused on the compute infrastructure behind AI. Nothing on this site is an offer to sell securities, or a commitment to lend.

### Icon

The favicon is the color icon (`/favicon.svg`, with `/favicon.ico` for older browsers). Apple, Android, and maskable icons, `site.webmanifest`, and the 1200×630 Open Graph image are the web files from `public/North_Echo_Logo_Package/02_Web`, copied to the public root so the manifest paths stay stable. The rest of that package is the master set for print, social, and decks.

## 8. Pages and copy that must stay put

Financing descriptions, hero, and report line are in section 1 and section 3. Do not narrow the firm back down to “hardware credit only,” and do not add a claim that North Echo does not finance buildings, power, or colocation unless the product decision changes again.

Capacity copy that must stay:

- “Compute operations, simplified.”
- “We deploy the cluster behind production workloads.”
- “Bare metal access for inference and training.”
- “Bare-metal NVIDIA fleets.”
- “Dedicated nodes and racks under long-term contract, with full-stack control and no shared tenancy.”
- “Scoped to your workload.”
- “Each deployment is sized to one customer, then procured, installed and operated by us. You run the model and software.”
- Scope, Procure, Install, Operate, with their current sentences.
- “We handle infrastructure, from procurement to uptime. Your team keeps the stack: orchestration, runtimes and models.”
- “Reserve capacity.” and “Tell us what you need.”

Emails:

- Financing and the report: `invest@northecho.com`. Visible at the bottom of the homepage and in the footer. Not in the hero.
- Capacity requests: `compute@northecho.com`, inside the form’s mailto.

## 9. Implementation

Tokens live once in `app/globals.css`. Tailwind names in `tailwind.config.ts` point at those variables: `paper`, `ink`, `harbor`, `harbor-deep`, `sky`, `stone`, `slate`, `rule`, `up`, `down`, `font-serif`, `font-sans`, `max-w-container`, `max-w-prose`, `text-caption`, `shadow-float`.

| Concern | File |
| --- | --- |
| Tokens, type scale, focus | `app/globals.css` |
| Tailwind map | `tailwind.config.ts` |
| Font link, default title | `app/layout.tsx` |
| Homepage | `app/page.tsx`, `components/home/CapitalView.tsx` |
| Capacity page | `app/capacity/page.tsx`, `components/home/CapacityView.tsx` |
| Header and footer | `components/home/SiteHome.tsx` |
| Buttons, logo, cards, form, carousel | `components/ui/` |
| Header, footer, favicon, and social images | `public/header-logo-color.svg`, `public/header-logo-reversed.svg`, `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/site.webmanifest`, `public/og-image-1200x630.png` |
| Master logo package | `public/North_Echo_Logo_Package/` |

Title template: `%s · North Echo`. The homepage title is absolute: “North Echo.”

Before shipping a visual change:

- Paper or white page backgrounds only. Harbor appears as a band only in the footer.
- Body is ink. H1 is harbor. Links and buttons are harbor, never sky.
- Headings are Georgia. UI is Calibri or Carlito. No second sans is loaded.
- Buttons, fields, and cards use a 4px radius. No pills, gradients, or glows.
- Text contrast matches the table in section 4.
- Check 375px, 768px, and 1280px. Keyboard focus is visible, including on the footer.
- Financing copy and capacity copy were not mixed.
