# State of AI Search Readiness & `llms.txt` Adoption — 10,000 Top Global Websites (Dec 2026)

> **Live Audit Date:** `2026-12-07` | **Domains Audited:** `10,000` (`5,812` HTTP-reachable) | **Apify Compute Cost:** `$0.1219` | **Tool:** [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) (`$3.00/1k`) | **Live Observatory:** [barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai)

## Executive Summary

- **`/llms.txt` Adoption:** **1,309 / 10,000 (13.1%)** publish a valid `/llms.txt`, and **233 (2.3%)** also ship `/llms-full.txt`.
- **Active AI Crawler Blocking:** **1,385 / 10,000 (13.9%)** explicitly block at least one AI crawler in `robots.txt` (RFC 9309 evaluated).
- **Average GEO / AI Readiness Score:** **35.7 / 100** across all 10,000 websites.

## 1. Adoption & Blocking by Sector

| Sector | Domains | Avg Score | `/llms.txt` | `/llms.txt` % | `/llms-full.txt` | Blocks >=1 Bot | Block % |
|---|---:|---:|---:|---:|---:|---:|---:|
| **AI & DevTools** | 60 | 75.8 | 44 | **73.3%** | 20 | 4 | **6.7%** |
| **B2B SaaS** | 60 | 68.0 | 39 | **65.0%** | 6 | 5 | **8.3%** |
| **Cloud & Security** | 40 | 69.0 | 25 | **62.5%** | 7 | 1 | **2.5%** |
| **E-commerce & Marketplaces** | 40 | 43.7 | 13 | **32.5%** | 8 | 7 | **17.5%** |
| **EU, DACH & CZ Tech** | 49 | 53.3 | 11 | **22.4%** | 2 | 13 | **26.5%** |
| **Global Media & Knowledge** | 40 | 37.7 | 8 | **20.0%** | 1 | 30 | **75.0%** |
| **Global Top-10K Web (Tranco)** | 9,000 | 35.2 | 1,086 | **12.1%** | 173 | 1,217 | **13.5%** |
| **Global Top-1K Web (Tranco)** | 711 | 31.9 | 83 | **11.7%** | 16 | 108 | **15.2%** |

## 2. Most Blocked AI Crawlers Across All 10,000 Websites

| AI Crawler | Sites Blocking `/` | Share |
|---|---:|---:|
| `Bytespider` | **1,126** | 11.3% |
| `CCBot` | **1,126** | 11.3% |
| `GPTBot` | **1,046** | 10.5% |
| `ClaudeBot` | **1,004** | 10.0% |
| `Google-Extended` | **894** | 8.9% |
| `anthropic-ai` | **888** | 8.9% |
| `PerplexityBot` | **617** | 6.2% |
| `ChatGPT-User` | **532** | 5.3% |
| `OAI-SearchBot` | **409** | 4.1% |

## 3. Open Dataset & Reproducibility

- **Full 10,000-row Open CSV:** [`datasets/ai-readiness-benchmark-2026-12.csv`](../datasets/ai-readiness-benchmark-2026-12.csv)
- **Interactive Observatory:** [barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/#ai)
- **Audit your own domains:** [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) (`$3.00 / 1,000 domains`, `$0` start fee).
