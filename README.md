# ReferUSA website

Public landing page for ReferUSA, a free list of vetted deals from American companies.

Live site: https://otctrading101.github.io/referusa/

This is a single static page. There is no build step and no paid hosting.

## Edit a deal or add a new one

All deals live in `deals.js` in the `window.REFERUSA_DEALS` array. Change that file and redeploy. You do not need to edit `index.html`.

### Turn a “Coming soon” card into a live link

Find the deal and change two fields. Example for Goldco:

```js
url: "https://example.com/your-affiliate-link",
status: "live",
```

Leave `investment: true` on gold, IRA, and other investment offers so the page keeps the “not financial advice” note.

### Add a new deal

Copy an existing object into the array. Required fields:

| Field | What to put |
| --- | --- |
| `id` | Short unique slug, like `"nordvpn"` |
| `name` | Company name shown on the card |
| `category` | Short label, like `"VPN"` or `"Charting"` |
| `offer` | Short offer line for live deals, or `null` |
| `blurb` | One or two plain sentences. Do not overstate discounts. |
| `url` | Full affiliate URL, or `null` until approved |
| `status` | `"live"` only when `url` is a real affiliate link; otherwise `"coming_soon"` |
| `investment` | `true` for gold, IRA, or investment research; otherwise `false` |

A card is clickable only when `status` is `"live"` and `url` is a non-empty string. Coming soon cards never get a link.

## Deploy an update

From this folder:

```bash
git add deals.js
git commit -m "Add live link for Goldco"
git push origin main
```

GitHub Pages updates the live site from the `main` branch, usually within a minute or two.

## Legal copy

Keep the affiliate disclosure on the page, near the deals:

> ReferUSA may earn a commission when you buy through these links, at no extra cost to you.

Do not put a personal name, home address, or phone number on the site. The public contact is referusahq@gmail.com.

## TradingView note

The live TradingView URL is the current partner link, including a Black Friday path. If that path stops working, replace `url` in `deals.js` with the current partner link from the TradingView dashboard. The offer language must stay accurate: up to $15 off the next plan for new users who sign up through the link. Do not describe it as a discount on the first purchase unless TradingView changes the terms.

## TrendSpider note

The live TrendSpider URL is https://trendspider.com/?_go=patriotstevo. Audience coupon: code 10TS is 10% off any plan for 12 months. Keep that wording accurate unless TrendSpider changes the terms. FirstPromoter payout is not set yet.
