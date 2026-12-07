# ForgeCrawl Open Datasets, Live Dashboard & n8n/MCP Tools

> 🌐 **Live Interactive Observatory v2:** **[barcuchj.github.io/forgecrawl-open-datasets-mcp](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/)** — search, filter, sort & export **53,604 live Dec 2026 MIT records + a 1.84M-word YouTube AI/Dev RAG corpus** across **7 monthly benchmarks**! (`/llms.txt` available at [`/llms.txt`](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/llms.txt))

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

## 3. Included Open Datasets & Studies (Dec 2026 — 53,604 Live Rows + 1.84M-Word RAG Corpus)

- **[AI Readiness & `llms.txt` Benchmark — 10,000 Top Global Websites](./studies/ai-readiness-llms-txt-benchmark-dec-2026.md)** + **[CSV](./datasets/ai-readiness-benchmark-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai)** — RFC 9309 `/llms.txt` & AI crawler blocking across **10,000 websites**: **more top websites block AI crawlers (13.9% / 1,385)** than publish `/llms.txt` (**13.1% / 1,309**), while AI & DevTools hit **73.3%** `/llms.txt` adoption
- **[Central European Real Estate Price/m² & Gross Rental Yield Index — 5,344 Live Listings Across 13 Cities](./studies/central-europe-real-estate-index-dec-2026.md)** + **[CSV](./datasets/ce-real-estate-index-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#realestate)** — Sales vs. Rentals across **13 CZ/AT/PL cities**: Wrocław (**5.62%**), Warszawa (**5.50%**), Ostrava (**4.47%**), Wien (€6,460/m², **4.22%**), Plzeň (**4.17%**), Graz (**4.04%**), Hradec Králové (**3.89%**), Olomouc (**3.80%**), Linz (**3.65%**), České Budějovice (**3.62%**), Praha (€6,809/m², **3.44%**), Salzburg (€8,235/m², **3.43%**) & Brno (**3.41%**)
- **[Top 108 AI, SaaS & Consumer iOS Apps — 20,622 Customer Reviews & 1–2★ Pain-Point Corpus](./studies/saas-ai-ios-reviews-pain-points-dec-2026.md)** + **[CSV](./datasets/saas-ai-ios-reviews-5000-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#appstore)** — **43.4%** of recent reviews are 1–2★ despite high headline ratings, with automated complaint theme breakdown
- **[Live Tech Hiring Signals Index — 10,666 Open ATS Roles Across 86 Companies](./studies/tech-ats-hiring-signals-dec-2026.md)** + **[CSV](./datasets/tech-ats-hiring-index-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ats)** — Greenhouse, Lever & Ashby hiring breakdown (**20.6%** explicit remote share)
- **[Shopify D2C Holiday Discounts & Stockout Benchmark — 5,815 Live SKUs Across 30 Brands](./studies/shopify-d2c-holiday-discounts-dec-2026.md)** + **[CSV](./datasets/shopify-d2c-discounts-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#shopify)** — **23.5%** (`1,369/5,815`) of sampled SKUs on active holiday compare-at markdowns
- **[Open YouTube AI & Developer Talks RAG Corpus — 213 Full Transcripts (1,840,165 Words / 181.3 hrs)](./studies/youtube-ai-dev-transcripts-rag-corpus-dec-2026.md)** + **[🤗 Hugging Face Dataset](https://huggingface.co/datasets/ForgeCrawl/youtube-ai-dev-rag-corpus-dec-2026)** + **[RAG JSONL (9.5 MB)](./datasets/youtube-ai-dev-rag-corpus-2026-12.jsonl)** + **[CSV](./datasets/youtube-ai-dev-rag-corpus-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#youtube)** — 23 top channels (freeCodeCamp, Karpathy, Stanford Online, MIT OCW, YC, StatQuest, Yannic Kilcher, Hugging Face, 3Blue1Brown, OpenAI, Anthropic, DeepMind)
- **[European B2B Tech Stack, Impressum & DNS MX Compliance Study — 944 Companies Across 10 Markets](./studies/eu-b2b-techstack-impressum-dec-2026.md)** + **[CSV](./datasets/eu-b2b-techstack-impressum-2026-12.csv)** + **[Live Tab](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#b2b)** — DE/AT/CH/CZ/SK/PL/FR/NL/SE/UK Impressum compliance (**32.9%**), MX-verified emails (**36.8%**) & tech stack leaders

---

## 4. Importable n8n Workflows

- **5 Production n8n Templates Repository:** [`barcuchj/forgecrawl-n8n-templates`](https://github.com/barcuchj/forgecrawl-n8n-templates) (YouTube AI Brief, Shopify Price Alerts, App Store 1–2★ Review Miner, EU B2B Hiring-Signal Lead Gen, CZ/AT Real Estate Telegram Alerts)
- [`workflows/n8n-ai-readiness-workflow.json`](./workflows/n8n-ai-readiness-workflow.json) — Bulk domain `llms.txt` & GEO audit in n8n
- [`workflows/n8n-ats-jobs-slack-workflow.json`](./workflows/n8n-ats-jobs-slack-workflow.json) — Daily Greenhouse / Lever / Ashby hiring monitor
