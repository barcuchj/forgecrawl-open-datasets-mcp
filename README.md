# ForgeCrawl Open Datasets, Live Dashboard & n8n/MCP Tools

> 🌐 **Live Interactive Observatory:** **[barcuchj.github.io/forgecrawl-open-datasets-mcp](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/)** — search, sort & download **10,824 live Dec 2026 records + a 663,752-word YouTube RAG JSONL corpus** across **7 open-data benchmarks**!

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

## 3. Included Open Datasets & Studies (Dec 2026 — 10,824 Live Rows + 663k-Word RAG Corpus)

- **[AI Readiness & `llms.txt` Benchmark — 1,000 Top Global Websites](./studies/ai-readiness-llms-txt-benchmark-dec-2026.md)** + **[CSV](./datasets/ai-readiness-benchmark-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai)** — RFC 9309 `/llms.txt` & AI crawler blocking across 289 curated tech/media/EU sites + 711 Tranco Top-1K domains (**22.3%** publish `/llms.txt`, **16.8%** block ≥1 AI crawler; 73.3% AI/DevTools vs. 11.7% Tranco Top-1K)
- **[Central European Real Estate Price/m² & Gross Rental Yield Index — 1,648 Live Listings](./studies/central-europe-real-estate-index-dec-2026.md)** + **[CSV](./datasets/ce-real-estate-index-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#realestate)** — Sales vs. Rentals across Praha (€7,180/m², **3.18%** yield), Brno (**3.52%**), Wien (€6,420/m², **4.26%**), Ostrava (**4.54%**) & Warszawa (€4,382/m², **5.37%**)
- **[Top 25 AI & SaaS iOS Apps — 5,000 Customer Reviews & 1–2★ Pain-Point Corpus](./studies/saas-ai-ios-reviews-pain-points-dec-2026.md)** + **[CSV](./datasets/saas-ai-ios-reviews-5000-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#appstore)** — 40.3% of recent reviews are 1–2★ despite 4.6★ headline ratings (Evernote 82%, LinkedIn 79.5%, Figma 73%)
- **[Live Tech Hiring Signals Index — 1,981 Open ATS Roles (28 Companies)](./studies/tech-ats-hiring-signals-dec-2026.md)** + **[CSV](./datasets/tech-ats-hiring-index-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ats)** — Greenhouse, Lever & Ashby hiring breakdown (15.1% explicit remote share, 442 Sales/GTM, 238 AI/ML)
- **[European B2B Tech Stack, Impressum & DNS MX Compliance Study — 124 Companies](./studies/eu-b2b-techstack-impressum-dec-2026.md)** + **[CSV](./datasets/eu-b2b-techstack-impressum-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#b2b)** — DE/AT/CH/CZ/SK/PL/EU Impressum compliance (52.4%), MX-verified emails (41.1%) & tech stack leaders (Cloudflare, Next.js, Vercel)
- **[Open YouTube AI & Developer Talks RAG Corpus — 34 Full Transcripts (663,752 Words / 64.3 hrs)](./studies/youtube-ai-dev-transcripts-rag-corpus-dec-2026.md)** + **[RAG JSONL (3.3 MB)](./datasets/youtube-ai-dev-rag-corpus-2026-12.jsonl)** + **[CSV](./datasets/youtube-ai-dev-rag-corpus-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#youtube)** — Andrej Karpathy, 3Blue1Brown, freeCodeCamp, Fireship & TED talks ready for vector embeddings
- **[Shopify D2C Holiday Discounts & Stockout Benchmark — 1,037 Live SKUs Across 6 Brands](./studies/shopify-d2c-holiday-discounts-dec-2026.md)** + **[CSV](./datasets/shopify-d2c-discounts-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#shopify)** — **24.7%** of sampled SKUs (256/1,037) on active holiday sale (Our Place 85.4%, Kylie Cosmetics 44.4%, Alo Yoga 12.8%)

---

## 4. Importable n8n Workflows

- **5 Production n8n Templates Repository:** [`barcuchj/forgecrawl-n8n-templates`](https://github.com/barcuchj/forgecrawl-n8n-templates) (YouTube AI Brief, Shopify Price Alerts, App Store 1–2★ Review Miner, EU B2B Hiring-Signal Lead Gen, CZ/AT Real Estate Telegram Alerts)
- [`workflows/n8n-ai-readiness-workflow.json`](./workflows/n8n-ai-readiness-workflow.json) — Bulk domain `llms.txt` & GEO audit in n8n
- [`workflows/n8n-ats-jobs-slack-workflow.json`](./workflows/n8n-ats-jobs-slack-workflow.json) — Daily Greenhouse / Lever / Ashby hiring monitor
