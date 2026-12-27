# SaaS Bank-KYC, Stripe Freeze & AI-Agent GEO (`llms.txt`) Auditor (`v2.1.0`)

Zero-dependency Node CLI & GitHub Action that inspects any live SaaS, AI app, or e-commerce domain across **12 real Mercury, Airwallex, Relay, US Stripe, and AI-Agent (`llms.txt` / Schema.org) underwriting checks**.

Powered by the free zero-auth diagnostic endpoint at **[One Person Company (`onepersoncompany.com`)](https://onepersoncompany.com/stripe-kyc-website-scanner)** (Operated by Rooster Rooster LLC).

## Why Founders Run This Before Connecting Stripe or Applying to Mercury / Airwallex

Over 60% of preventable non-resident US LLC bank rejections and sudden Stripe 25% rolling reserves trace back to 4 missing public routes:
1. Missing `/refund` policy or 1-click subscription cancellation disclosure;
2. Homepage footer & `/terms` missing the exact registered US LLC legal entity name (`Operated by [Your LLC], a Wyoming LLC`);
3. Missing visible `support@` customer billing contact;
4. Missing `/llms.txt` & JSON-LD structured data for Claude, ChatGPT, and Perplexity answer-engine discovery.

## Browser UI (Instant Zero-Install Scan)

- **English:** https://onepersoncompany.com/stripe-kyc-website-scanner
- **简体中文:** https://onepersoncompany.com/zh/stripe-kyc-website-scanner
- **Español:** https://onepersoncompany.com/es/kits-y-contratos-llc
- **Português:** https://onepersoncompany.com/pt/kits-e-contratos-llc

## CLI & CI Usage

```bash
git clone https://github.com/xq002011-cpu/saas-kyc-and-geo-auditor.git
node saas-kyc-and-geo-auditor/audit.mjs yourdomain.com
```

Or connect via Remote MCP (`32` tools, zero API key):

```bash
claude mcp add --transport http onepersoncompany https://onepersoncompany.com/api/mcp
```

## Auto-Generate Custom Drop-In `terms.html`, `privacy.html`, `refund.html`, `llms.txt` & US LLC Operating Agreements

- [Company-in-a-Box + Custom Domain Legal/KYC Concierge](https://onepersoncompany.com/company-in-a-box) ([中文详情](https://onepersoncompany.com/zh/company-in-a-box))
- [Free Single-Member US LLC Operating Agreement Generator](https://onepersoncompany.com/single-member-llc-operating-agreement-generator)
- [Free Form W-8BEN vs. Form W-9 Client AP Letter Generator](https://onepersoncompany.com/w8ben-vs-w9-foreign-owned-us-llc)
