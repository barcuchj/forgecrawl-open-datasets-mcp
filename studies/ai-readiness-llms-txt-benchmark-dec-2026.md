# State of AI Search Readiness & `llms.txt` Adoption — 289 Top Global Websites (Dec 2026)

> **Live Audit Date:** `2026-12-07` | **Domains Audited:** `289` (`230` HTTP-reachable) | **Runtime:** `25.2s` | **Apify Compute Cost:** `$0.0082` | **Tool:** [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) (`$3.00/1k`)

## Executive Summary (Key Findings)

- **`llms.txt` Adoption:** **140/289 (48.4%)** publish a valid `/llms.txt` file, and **44/289 (15.2%)** also publish `/llms-full.txt`.
- **Active AI Crawler Blocking:** **60/289 (20.8%)** explicitly block at least one major AI crawler in `robots.txt` (RFC 9309 evaluated).
- **Structured Data & Discovery:** **134/289 (46.4%)** expose Schema.org JSON-LD, **247/289 (85.5%)** expose XML sitemaps, and **260/289 (90.0%)** expose valid `robots.txt`.
- **Average AI Readiness / GEO Score:** **59.7 / 100** across all 289 domains.

## 1. Adoption & Blocking by Industry Sector

| Sector | Domains | Avg Score | `llms.txt` Found | `llms.txt` % | `llms-full.txt` | Blocks >=1 AI Bot | Block % |
|---|---:|---:|---:|---:|---:|---:|---:|
| **AI & DevTools** | 60 | 75.8 | 44 | **73.3%** | 20 | 4 | **6.7%** |
| **B2B SaaS** | 60 | 68.0 | 39 | **65.0%** | 6 | 5 | **8.3%** |
| **Cloud & Security** | 40 | 69.0 | 25 | **62.5%** | 7 | 1 | **2.5%** |
| **E-commerce & Marketplaces** | 40 | 43.7 | 13 | **32.5%** | 8 | 7 | **17.5%** |
| **EU, DACH & CZ Tech** | 49 | 53.3 | 11 | **22.4%** | 2 | 13 | **26.5%** |
| **Global Media & Knowledge** | 40 | 37.7 | 8 | **20.0%** | 1 | 30 | **75.0%** |

## 2. Most Blocked AI Crawlers (RFC 9309 `robots.txt` Audit)

| AI Crawler (`User-agent`) | Sites Blocking Root (`/`) | Share of Audited Sites |
|---|---:|---:|
| `Bytespider` | **51** | 17.6% |
| `CCBot` | **44** | 15.2% |
| `ClaudeBot` | **43** | 14.9% |
| `GPTBot` | **35** | 12.1% |
| `anthropic-ai` | **35** | 12.1% |
| `PerplexityBot` | **30** | 10.4% |
| `Google-Extended` | **28** | 9.7% |
| `ChatGPT-User` | **17** | 5.9% |
| `OAI-SearchBot` | **14** | 4.8% |

## 3. Top 20 AI-Ready Websites (Publishing `llms.txt`)

| Domain | Sector | Score | `llms.txt` Size | `llms-full.txt` | JSON-LD Blocks | Blocked AI Bots |
|---|---|---:|---:|---|---:|---:|
| `brex.com` | B2B SaaS | **100** | 250,000 chars | Yes | 1 | 0 |
| `supabase.com` | AI & DevTools | **100** | 67,125 chars | Yes | 4 | 0 |
| `awaytravel.com` | E-commerce & Marketplaces | **100** | 39,459 chars | Yes | 3 | 0 |
| `prisma.io` | AI & DevTools | **100** | 38,496 chars | Yes | 1 | 0 |
| `render.com` | AI & DevTools | **100** | 32,661 chars | Yes | 3 | 0 |
| `timescale.com` | Cloud & Security | **100** | 32,493 chars | Yes | 1 | 0 |
| `neon.tech` | AI & DevTools | **100** | 31,502 chars | Yes | 1 | 0 |
| `milvus.io` | AI & DevTools | **100** | 22,135 chars | Yes | 3 | 0 |
| `replit.com` | AI & DevTools | **100** | 20,370 chars | Yes | 1 | 0 |
| `cloudflare.com` | AI & DevTools | **100** | 17,169 chars | Yes | 3 | 0 |
| `resend.com` | AI & DevTools | **100** | 16,510 chars | Yes | 1 | 0 |
| `zapier.com` | AI & DevTools | **100** | 16,462 chars | Yes | 2 | 0 |
| `digitalocean.com` | Cloud & Security | **100** | 13,123 chars | Yes | 3 | 0 |
| `turso.tech` | AI & DevTools | **100** | 12,092 chars | Yes | 1 | 0 |
| `grafana.com` | AI & DevTools | **100** | 10,505 chars | Yes | 1 | 0 |
| `upstash.com` | AI & DevTools | **100** | 8,463 chars | Yes | 1 | 0 |
| `fly.io` | AI & DevTools | **100** | 7,666 chars | Yes | 7 | 0 |
| `mintlify.com` | AI & DevTools | **100** | 6,839 chars | Yes | 1 | 0 |
| `clerk.com` | Cloud & Security | **100** | 6,808 chars | Yes | 2 | 0 |
| `casper.com` | E-commerce & Marketplaces | **100** | 5,666 chars | Yes | 2 | 0 |

## 4. Most Restrictive Domains (Blocking Major AI Crawlers)

| Domain | Sector | Blocked Bots Count | Blocked AI Crawlers |
|---|---|---:|---|
| `bbc.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `bloomberg.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `cnbc.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `economist.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `faz.net` | EU, DACH & CZ Tech | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `nytimes.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `reddit.com` | Global Media & Knowledge | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `sreality.cz` | EU, DACH & CZ Tech | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `zeit.de` | EU, DACH & CZ Tech | **9** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `amazon.com` | E-commerce & Marketplaces | **8** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `cnn.com` | Global Media & Knowledge | **8** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, CCBot, Bytespider` |
| `derstandard.at` | EU, DACH & CZ Tech | **8** | `GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `quora.com` | Global Media & Knowledge | **8** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, CCBot, Bytespider` |
| `zdnet.com` | Global Media & Knowledge | **8** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, CCBot, Bytespider` |
| `instacart.com` | E-commerce & Marketplaces | **7** | `GPTBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `reuters.com` | Global Media & Knowledge | **7** | `GPTBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `spiegel.de` | EU, DACH & CZ Tech | **7** | `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, CCBot, Bytespider` |
| `theverge.com` | Global Media & Knowledge | **7** | `ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `vox.com` | Global Media & Knowledge | **7** | `ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |
| `arstechnica.com` | Global Media & Knowledge | **6** | `ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Bytespider` |

## 5. Full Open Dataset & How to Reproduce on Your Own Domains

- **Full CSV Dataset (289 rows):** [`datasets/ai-readiness-benchmark-2026-12.csv`](../datasets/ai-readiness-benchmark-2026-12.csv)
- **Audit your own client/competitor domains in 60 seconds:** Run [`forgecrawl/ai-readiness-auditor`](https://apify.com/forgecrawl/ai-readiness-auditor) on Apify (`$3.00 / 1,000 domains` — Apify's free `$5/month` tier audits ~1,600 websites/month).
- **Automate in n8n / Make / AI Agents:** Works via Apify REST API (`run-sync-get-dataset-items`) and **Apify MCP Server**.

```bash
curl -X POST "https://api.apify.com/v2/acts/forgecrawl~ai-readiness-auditor/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://anthropic.com", "https://stripe.com", "https://yourdomain.com"], "maxConcurrency": 10}'
```
