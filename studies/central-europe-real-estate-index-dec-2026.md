# Central European Real Estate Price/m² & Gross Rental Yield Index — 1,648 Live Listings (Dec 2026)

> **Live Audit Date:** `2026-12-07` | **Total Listings:** `1,648` (Sales + Rentals) | **Cities:** Brno, Ostrava, Praha, Warszawa, Wien | **FX:** `1 EUR = 25.2 CZK = 4.28 PLN` | **Additional Apify Compute Cost:** `$0.0366`

## 1. Gross Annual Rental Yield & Payback Period by City (Sales vs. Rentals)

| City | Country | Sale Sample | Median Sale (€/m²) | Rent Sample | Median Rent (€/m²/mo) | Gross Annual Yield | Gross Payback |
|---|---|---:|---:|---:|---:|---:|---:|
| **Warszawa** | PL | 173 | **€4,382/m²** | 177 | €19.61/m² | **5.37%** | 18.6 yrs |
| **Ostrava** | CZ | 134 | **€2,800/m²** | 120 | €10.60/m² | **4.54%** | 22.0 yrs |
| **Wien** | AT | 148 | **€6,420/m²** | 148 | €22.78/m² | **4.26%** | 23.5 yrs |
| **Brno** | CZ | 271 | **€5,763/m²** | 179 | €16.90/m² | **3.52%** | 28.4 yrs |
| **Praha** | CZ | 98 | **€7,180/m²** | 200 | €19.03/m² | **3.18%** | 31.4 yrs |

## 2. Sale Prices Breakdown by Portal (Agency vs. Direct Owner)

| City | Portal | Country | Sample | Median Sale (€/m²) | Median Local Price/m² |
|---|---|---|---:|---:|---:|
| **Praha** | Sreality | CZ | 98 | **€7,180/m²** | 180,945 CZK/m² |
| **Wien** | Willhaben | AT | 148 | **€6,420/m²** | 6,421 EUR/m² |
| **Brno** | Sreality | CZ | 211 | **€5,925/m²** | 149,303 CZK/m² |
| **Brno** | Bezrealitky | CZ | 60 | **€5,180/m²** | 130,528 CZK/m² |
| **Warszawa** | Otodom | PL | 173 | **€4,382/m²** | 18,756 PLN/m² |
| **Ostrava** | Sreality | CZ | 134 | **€2,800/m²** | 70,560 CZK/m² |

## 3. Open Dataset & Ready-to-Run Automation

- **Full Normalized CSV (1,648 rows):** [`datasets/ce-real-estate-index-2026-12.csv`](../datasets/ce-real-estate-index-2026-12.csv)
- **Interactive Explorer:** [ForgeCrawl Live Data Dashboard](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/)
- **Actors Used:** [`sreality-cz-scraper`](https://apify.com/forgecrawl/sreality-cz-scraper) (`$0.60/1k`), [`bezrealitky-scraper`](https://apify.com/forgecrawl/bezrealitky-scraper) (`$1.50/1k`), [`willhaben-at-scraper`](https://apify.com/forgecrawl/willhaben-at-scraper) (`$0.60/1k`), [`otodom-pl-scraper`](https://apify.com/forgecrawl/otodom-pl-scraper) (`$0.80/1k`).
- **Free 5-Min Telegram Deal Alert Bot (n8n JSON):** [`cz-at-real-estate-telegram-alerts.json`](https://github.com/barcuchj/forgecrawl-n8n-templates/blob/main/workflows/cz-at-real-estate-telegram-alerts.json)
