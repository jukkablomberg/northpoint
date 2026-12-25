# NorthPoint

Open playbooks from [NorthPoint](https://northpoint.fi?utm_source=github&utm_medium=readme&utm_campaign=northpoint-skills) — a crypto-native growth company. AI-fueled growth, run by an operator.

Eleven skills: the eight marketing-compliance rule packs NorthPoint built and ran internally, plus the MiCA checklist, the crypto-CMO AI stack, and the company-context file every pack reads first. All of it free, in full, under MIT.

Each skill is one `SKILL.md` — plain Markdown carrying the rules, the judgment notes and the output format. No code, no account, no runtime.

> **Marketing skills live in [`jukkablomberg/marketingos`](https://github.com/jukkablomberg/marketingos)** — the marketing layer of Portfolio OS (job split, marketing check, AEO audit, competitor snapshot, weekly review). This repository is the compliance and crypto layer. The AEO audit moved there on 2026-11-09 as `aeo-visibility-audit`; `aeo-visibility-audit-pro` retired from this repository on 2026-11-17, when the public check at northpoint.fi/check/aeo repointed its pack link.

## Install

Everything:

```
npx skills add jukkablomberg/northpoint
```

One skill at a time:

```
npx skills add jukkablomberg/northpoint --skill crypto-company-context
npx skills add jukkablomberg/northpoint --skill mica-marketing-self-audit-pro
npx skills add jukkablomberg/northpoint --skill fca-financial-promotions-pro
npx skills add jukkablomberg/northpoint --skill gdpr-marketing-self-audit-pro
npx skills add jukkablomberg/northpoint --skill sec-retail-communications-pro
npx skills add jukkablomberg/northpoint --skill mas-marketing-self-audit-pro
npx skills add jukkablomberg/northpoint --skill vara-marketing-self-audit-pro
npx skills add jukkablomberg/northpoint --skill tge-launch-readiness-pro
npx skills add jukkablomberg/northpoint --skill ad-creative-compliance-pro
npx skills add jukkablomberg/northpoint --skill mica-marketing-self-audit
npx skills add jukkablomberg/northpoint --skill crypto-cmo-ai-stack
```

List the marketplace before installing:

```
npx skills add jukkablomberg/northpoint --list
```

### Claude Code

```
/plugin marketplace add jukkablomberg/northpoint
/plugin install crypto-company-context
/plugin install mica-marketing-self-audit-pro
/plugin install fca-financial-promotions-pro
/plugin install gdpr-marketing-self-audit-pro
/plugin install sec-retail-communications-pro
/plugin install mas-marketing-self-audit-pro
/plugin install vara-marketing-self-audit-pro
/plugin install tge-launch-readiness-pro
/plugin install ad-creative-compliance-pro
/plugin install mica-marketing-self-audit
/plugin install crypto-cmo-ai-stack
```

### Everything else

Claude.ai: upload the file under Settings → Capabilities → Skills, or add it to a Project's knowledge. Cursor: drop it into `.cursor/rules/`. ChatGPT, Gemini, a local model: paste the file as the system prompt and the asset as the message.

## The skills

| Skill | Size | What it does |
|---|---|---|
| [`crypto-company-context`](./skills/crypto-company-context/SKILL.md) | context file | Run once per company, first: writes `.agents/crypto-company.md` — jurisdictions, licences, token status, claims inventory — which every other skill reads before it runs. |
| [`mica-marketing-self-audit-pro`](./skills/mica-marketing-self-audit-pro/SKILL.md) | 40 rules | Crypto marketing in the EU under MiCA (Regulation (EU) 2023/1114), with what national supervisors have published about adverts. |
| [`fca-financial-promotions-pro`](./skills/fca-financial-promotions-pro/SKILL.md) | 25 rules | Crypto promotions in the UK: section 21 FSMA, the Financial Promotion Order, FCA Handbook COBS 4.12A and the advertising code. |
| [`gdpr-marketing-self-audit-pro`](./skills/gdpr-marketing-self-audit-pro/SKILL.md) | 30 rules | GDPR and the ePrivacy Directive for marketing: consent, cookies, forms, email, profiling. |
| [`sec-retail-communications-pro`](./skills/sec-retail-communications-pro/SKILL.md) | 25 rules | Crypto marketing to US consumers: section 17(a) and 17(b) of the Securities Act, Howey, consumer protection, stablecoins. |
| [`mas-marketing-self-audit-pro`](./skills/mas-marketing-self-audit-pro/SKILL.md) | 29 rules | Crypto marketing in Singapore under MAS Guidelines PS-G02 and Notice PSN08. |
| [`vara-marketing-self-audit-pro`](./skills/vara-marketing-self-audit-pro/SKILL.md) | 38 rules | Crypto marketing in Dubai under the VARA Marketing Regulations 2024 and the VARA rulebooks. |
| [`tge-launch-readiness-pro`](./skills/tge-launch-readiness-pro/SKILL.md) | 28 rules | The marketing of a token launch in one pass: EU, UK, US, UAE, Singapore. |
| [`ad-creative-compliance-pro`](./skills/ad-creative-compliance-pro/SKILL.md) | 32 rules | Pictures, video and app stores: warnings, paid posts, false reviews, and what the ad platforms allow. |
| [`mica-marketing-self-audit`](./skills/mica-marketing-self-audit/SKILL.md) | 40 rules | The same 40 rules as the MiCA pack, as a short tick list without the notes. |
| [`crypto-cmo-ai-stack`](./skills/crypto-cmo-ai-stack/SKILL.md) | the stack + 5 rules | The tools used to run crypto marketing solo, the judgment layer on top, and what not to use AI for. |

The eight packs hold 247 rules (version 2, 25 December 2026). `mica-marketing-self-audit` adds none: it is the 40 rules of the MiCA pack as a short list, written by `scripts/gen-mica-checklist.mjs`.

Every rule names the text it rests on and says whether that is law, an authority's view, a platform's rule or our own reading. Each pack folder has two lists: `known-texts.csv` (every text the pack cites, with its link and the day we read it) and `never-cite.csv` (texts that do not exist, are out of force or do not say what people claim). Some rules are marked “hold”: we could not open the text ourselves, so open it once before you rely on the rule.

Every pack states, in its own words, that it is an operator-grade heuristic and not legal advice. That line is load-bearing. Do not delete it when you fork.

## Attribution

The rules are free. MIT means you can fork them, change them, run them inside a commercial product and never ask anyone. Attribution is not a licence condition — it is a request, and the only thing asked in return:

> Rules from NorthPoint — https://northpoint.fi

If a pack tells you something useful, the two places to send someone:

- **[northpoint.fi/check](https://northpoint.fi/check?utm_source=github&utm_medium=readme&utm_campaign=northpoint-skills)** — eleven free checks, no signup. Paste an asset, get a verdict. Same rule families as the packs, run for you.

- **[northpoint.fi/pricing](https://northpoint.fi/pricing?utm_source=github&utm_medium=readme&utm_campaign=northpoint-skills)** — the fractional-CMO plans, for when the problem is not one asset but the whole marketing function.

## About NorthPoint

NorthPoint is a crypto-native growth company: one operator plus an AI agent fleet, selling a fractional CMO seat. Three plans — Starter €2,490/mo, Growth €4,900/mo, Enterprise €15,000–50,000/mo — form-led, cancel any time. [northpoint.fi/pricing](https://northpoint.fi/pricing?utm_source=github&utm_medium=readme&utm_campaign=northpoint-skills).

The free checks are an awareness surface, not a product. These packs are the rule sets behind them, published so that nobody has to take the checks on faith.

Founded by Jukka Blomberg — ex-CMO at two international crypto exchanges (LocalBitcoins, NoOnes), now running growth for crypto and fintech companies through NorthPoint. [northpoint.fi](https://northpoint.fi?utm_source=github&utm_medium=readme&utm_campaign=northpoint-skills)

## Licence

MIT — see [LICENSE](./LICENSE). Fork, modify, use commercially.

## Contributing

This is a public record of opinions, not a community project. Issues are welcome when something is factually wrong, out of date, or broken. Pull requests that change the substance of a rule are unlikely to be merged — fork instead. Adding a pack: see [PUBLISH.md](./PUBLISH.md).
