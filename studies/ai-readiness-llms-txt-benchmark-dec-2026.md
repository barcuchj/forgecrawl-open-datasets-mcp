# State of AI Search Readiness & `llms.txt` Adoption — 1,000 Top Global Websites (Dec 2026)

> **Live Audit Date:** `2026-12-07` | **Domains Audited:** `1,000` (`610` HTTP-reachable) | **Apify Compute Cost (new batch):** `$0.0312` | **Tool:** [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) (`$3.00/1k`) | **Live Dashboard:** [barcuchj.github.io/forgecrawl-open-datasets-mcp](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/)

## Executive Summary

- **`/llms.txt` Adoption:** **223 / 1,000 (22.3%)** publish a valid `/llms.txt`, and **60 (6.0%)** also ship `/llms-full.txt`.
- **Active AI Crawler Blocking:** **168 / 1,000 (16.8%)** explicitly block at least one AI crawler in `robots.txt` (RFC 9309 evaluated).
- **Average GEO / AI Readiness Score:** **39.9 / 100** across all 1,000 websites.

## 1. Adoption & Blocking by Sector

| Sector | Domains | Avg Score | `/llms.txt` | `/llms.txt` % | `/llms-full.txt` | Blocks >=1 Bot | Block % |
|---|---:|---:|---:|---:|---:|---:|---:|
| **AI & DevTools** | 60 | 75.8 | 44 | **73.3%** | 20 | 4 | **6.7%** |
| **B2B SaaS** | 60 | 68.0 | 39 | **65.0%** | 6 | 5 | **8.3%** |
| **Cloud & Security** | 40 | 69.0 | 25 | **62.5%** | 7 | 1 | **2.5%** |
| **E-commerce & Marketplaces** | 40 | 43.7 | 13 | **32.5%** | 8 | 7 | **17.5%** |
| **EU, DACH & CZ Tech** | 49 | 53.3 | 11 | **22.4%** | 2 | 13 | **26.5%** |
| **Global Media & Knowledge** | 40 | 37.7 | 8 | **20.0%** | 1 | 30 | **75.0%** |
| **Global Top-1K Web (Tranco)** | 711 | 31.9 | 83 | **11.7%** | 16 | 108 | **15.2%** |

## 2. Most Blocked AI Crawlers Across All 1,000 Websites

| AI Crawler | Sites Blocking `/` | Share |
|---|---:|---:|
| `Bytespider` | **139** | 13.9% |
| `CCBot` | **131** | 13.1% |
| `GPTBot` | **118** | 11.8% |
| `ClaudeBot` | **118** | 11.8% |
| `Google-Extended` | **98** | 9.8% |
| `anthropic-ai` | **93** | 9.3% |
| `PerplexityBot` | **85** | 8.5% |
| `ChatGPT-User` | **61** | 6.1% |
| `OAI-SearchBot` | **52** | 5.2% |

## 3. Open Dataset & Reproducibility

- **Full 1,000-row Open CSV:** [`datasets/ai-readiness-benchmark-2026-12.csv`](../datasets/ai-readiness-benchmark-2026-12.csv)
- **Interactive Explorer:** [ForgeCrawl Live Observatory](https://barcuchj.github.io/forgecrawl-open-datasets-mcp/)
- **Audit your own domains:** [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) (`$3.00 / 1,000 domains`).
