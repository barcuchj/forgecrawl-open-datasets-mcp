# ForgeCrawl Open Datasets, n8n Workflows & MCP Scraper Tools

Ready-to-use **n8n automation templates**, **Apify MCP Server configurations** (for Claude Desktop, Cursor & LangChain), and **live market datasets** powered by [ForgeCrawl Labs on Apify Store](https://apify.com/forgecrawl).

---

## 1. Featured Scrapers & AI/MCP Tools

| Tool | Use Case | Price | Store Link |
| --- | --- | --- | --- |
| **YouTube Video & Transcript Scraper** | Video metadata + full caption transcripts for LLM/RAG | `$0.50 / 1k` | [Run on Apify](https://apify.com/forgecrawl/youtube-video-transcript-scraper) |
| **Shopify Store Products Scraper** | Full Shopify product catalogs, variants, prices & SKUs | `$0.40 / 1k` | [Run on Apify](https://apify.com/forgecrawl/shopify-products-fast-scraper) |
| **Apple App Store & Reviews Scraper** | App Store customer reviews & ratings across any country | `$0.30 / 1k` | [Run on Apify](https://apify.com/forgecrawl/appstore-reviews-apps-scraper) |
| **Otodom.pl Real Estate Scraper** | Polish apartment & house listings + district price/m² | `$0.80 / 1k` | [Run on Apify](https://apify.com/forgecrawl/otodom-pl-scraper) |
| **OLX.pl Classifieds & Real Estate** | Polish classifieds, real estate, electronics & vehicles | `$0.60 / 1k` | [Run on Apify](https://apify.com/forgecrawl/olx-pl-scraper) |
| **Bezrealitky.cz Real Estate Scraper** | Czech & Slovak direct-owner property sales & rentals | `$1.50 / 1k` | [Run on Apify](https://apify.com/forgecrawl/bezrealitky-scraper) |
| **Jobs.cz Czech Jobs Scraper** | Czech job listings, companies, localities & salary tags | `$0.50 / 1k` | [Run on Apify](https://apify.com/forgecrawl/jobs-cz-scraper) |
| **AI Readiness, GEO & `llms.txt` Auditor** | Audit `/llms.txt`, AI bot rules (`GPTBot`, `ClaudeBot`) & JSON-LD | `$3.00 / 1k` | [Run on Apify](https://apify.com/forgecrawl/ai-readiness-auditor) |
| **SPA Content Markdown Crawler** | Render JS/React/Next.js SPAs into clean RAG Markdown | `$1.20 / 1k` | [Run on Apify](https://apify.com/forgecrawl/spa-content-markdown-crawler) |
| **Fast Sitemap & HTML Table Extractors** | Recursive XML sitemaps & HTML tables to JSON/CSV | **Free** | [All ForgeCrawl Tools](https://apify.com/forgecrawl) |

---

## 2. Connect to Claude Desktop / Cursor via Apify MCP

Add any ForgeCrawl tool directly to your AI coding assistant using `@apify/actors-mcp-server`:

```json
{
  "mcpServers": {
    "forgecrawl-tools": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "forgecrawl/ai-readiness-auditor,forgecrawl/spa-content-markdown-crawler,forgecrawl/youtube-video-transcript-scraper"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

---

## 3. Included Open Datasets & Studies

- **[NEW — Dec 2026 Benchmark] [`studies/ai-readiness-llms-txt-benchmark-dec-2026.md`](./studies/ai-readiness-llms-txt-benchmark-dec-2026.md)** + **[`datasets/ai-readiness-benchmark-2026-12.csv`](./datasets/ai-readiness-benchmark-2026-12.csv)** — Live RFC 9309 `/llms.txt` & AI crawler audit of **289 top global SaaS, AI, Cloud, E-commerce, Media & EU/CZ websites** across 6 sectors (73.3% AI/DevTools adoption vs. 75.0% Global Media blocking)
- [`studies/AI_READINESS_MINI_STUDY.md`](./studies/AI_READINESS_MINI_STUDY.md) — Mini `/llms.txt` & AI crawler snapshot of 10 tech/SaaS domains
- [`studies/CZ_PRAGUE_BRNO_REAL_ESTATE_STUDY.md`](./studies/CZ_PRAGUE_BRNO_REAL_ESTATE_STUDY.md) + [`datasets/bezrealitky_prague_brno_sample.csv`](./datasets/bezrealitky_prague_brno_sample.csv) — 150 Prague no-commission apartment listings with median CZK/m² by disposition
- [`studies/PL_WARSAW_OTODOM_STUDY.md`](./studies/PL_WARSAW_OTODOM_STUDY.md) + [`datasets/otodom_warsaw_sample.csv`](./datasets/otodom_warsaw_sample.csv) — 100 Warsaw apartment listings with median PLN/m² by district

---

## 4. Importable n8n Workflows

- **5 Production n8n Templates Repository:** [`barcuchj/forgecrawl-n8n-templates`](https://github.com/barcuchj/forgecrawl-n8n-templates) (YouTube AI Brief, Shopify Price Alerts, App Store 1–2★ Review Miner, EU B2B Hiring-Signal Lead Gen, CZ/AT Real Estate Telegram Alerts)
- [`workflows/n8n-ai-readiness-workflow.json`](./workflows/n8n-ai-readiness-workflow.json) — Bulk domain `llms.txt` & GEO audit in n8n
- [`workflows/n8n-ats-jobs-slack-workflow.json`](./workflows/n8n-ats-jobs-slack-workflow.json) — Daily Greenhouse / Lever / Ashby hiring monitor
