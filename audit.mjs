#!/usr/bin/env node
// Zero-dependency CLI & CI gate calling https://onepersoncompany.com/api/v1/scan-domain

const domain = process.argv[2] || process.env.AUDIT_DOMAIN;
const minScore = Number(process.env.MIN_KYC_SCORE || 70);

if (!domain) {
  console.error("Usage: node audit.mjs <your-domain.com>  (set MIN_KYC_SCORE=70 to enforce CI threshold)");
  process.exit(1);
}

const res = await fetch(`https://onepersoncompany.com/api/v1/scan-domain?domain=${encodeURIComponent(domain)}`);
const data = await res.json();
if (!data.ok) {
  console.error("Scan error:", data.message || data.error);
  process.exit(1);
}

console.log(`\n=== Live KYC, Stripe & AI-GEO Audit: ${data.domain} ===`);
console.log(`Overall Score: ${data.overall_readiness_score}/100 (${data.risk_band})`);
console.log(`- Bank KYC Score:            ${data.scores.bank_kyc_score}/100`);
console.log(`- Stripe Underwriting Score: ${data.scores.stripe_underwriting_score}/100`);
console.log(`- AI-Agent GEO Score:        ${data.scores.ai_agent_geo_score}/100\n`);

if (data.failed_checks.length) {
  console.log("Flagged Underwriting & GEO Gaps:");
  for (const f of data.failed_checks) {
    console.log(`  [x] (${f.pillar} -${f.points_lost}) ${f.issue}`);
  }
  console.log(`\nInteractive Report & Instant Custom Legal/KYC File Builder:`);
  console.log(`  -> ${data.share_audit_url}`);
  console.log(`  -> https://onepersoncompany.com/company-in-a-box\n`);
}

if (data.overall_readiness_score < minScore) {
  console.error(`FAIL: Readiness score ${data.overall_readiness_score} is below MIN_KYC_SCORE=${minScore}.`);
  process.exit(2);
}
console.log("PASS: Domain meets KYC, Stripe & AI-GEO readiness threshold.");
