---
name: mica-marketing-self-audit-pro
description: Full MiCA marketing self-audit. Invoke when you submit a marketing asset (banner, ad, landing page, email, X post, video script, whitepaper excerpt, KOL contract, press release) for the full 40-rule audit. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the article of MiCA it rests on, or the supervisor who wrote it, or says that it is our own advice.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.0.0
  authored: 2026-05-05
  published: 2026-09-03
  revised: 2026-12-25
  jurisdiction: EU (MiCA, Regulation 2023/1114)
---

# MiCA Marketing Self-Audit Pro — 40 Rules

This is the engine that powers the full audit behind `northpoint.fi/check/mica`. The public version checks 5 rules. This skill checks all 40.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit a marketing asset (text, URL, or PDF excerpt) plus optional metadata: asset type, intended jurisdiction(s), launch date, who speaks (a licensed provider, somebody who offers a token, a stablecoin issuer, an influencer), and the kind of token (e-money token, asset-referenced token, other).

The model applies all 40 rules in order, classifies each as PASS / FLAG / FAIL, summarises the per-rule findings, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the specific text matched, the rule citation, the suggested rewrite
3. **Stamped read** (if Jukka is in the loop) — 1–3 sentences of judgment beyond the rule engine
4. **Audit-history row** — JSON object suitable for writing to the customer's Notion Audit History database

If asset is too short to reasonably audit (<50 words and not a banner): note that and ask for more context.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator with MiCA fluency.

**First ask who speaks and about what.** MiCA has different articles for different speakers. Mixing them is the most common mistake.

| The asset markets … | Who is bound | Articles | Rules of this pack |
|---|---|---|---|
| a service: account, app, exchange, custody, staking | the licensed crypto-asset service provider | 66 and 72 | categories A to D, G and H |
| a token that is not a stablecoin: its offer to the public or its listing | the offeror, the person seeking admission to trading, the platform operator | 7 and 9 | category E (41 to 44, 23), plus 2, 4, 14, 16 |
| an e-money token (a stablecoin on one currency) | its issuer, and others who offer it with the issuer's consent | 48 to 50, 53, 54 | 29, 23, 42 to 44 and category F |
| an asset-referenced token (a stablecoin on something else) | its issuer, and others who offer it with the issuer's consent | 16, 29, 36, 39, 40 | 29, 23, 42 to 44 and category F |

A provider that praises one token can fall into two rows (rule 53). If the asset does not say who speaks, say so and judge it as a provider's advert.

**The four kinds of basis.** Each rule carries one, and the finding must say it.
- **Law** — the article says it (21 rules).
- **Supervisor** — the article is general, and a named authority has written that it reads it this way (13 rules). That authority will judge by it in its own country; elsewhere it is a strong hint.
- **Our reading** — the article is general and we found no authority that has written it for this case (4 rules).
- **Good practice** — no article asks for it (2 rules).

**Severity.** FAIL only for Law and Supervisor rules: words the law asks for are missing or contradicted, or a supervisor has written that this must or must not be there. “Our reading” and “Good practice” are FLAG at most, with one exception that the rule itself names (false numbers and invented reviews, rule 10). PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads a page from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text from the asset. If the asset has no instance of the trigger, the rule passes (note "rule does not apply").
- **Rewrite suggestions are concrete.** Provide actual text the customer can substitute.
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once whether a point is law, a supervisor's reading or ours.
- **Never cite a document that is not in the list below.** Do not add “ESMA guidance” to a finding. If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **Cross-jurisdictional context.** Do not apply MiCA rules to assets explicitly closed to the EU; do flag if that is not visible.

---

## Which texts stand behind the rules

**There are no ESMA guidelines on crypto marketing that we could find.** The Finnish supervisor's list of EBA and ESMA guidelines for crypto firms and the German supervisor's list of guidelines under MiCA have none (both read on 24 December 2026). Versions of this pack before 2.0.0 named “ESMA guidance” in 22 rules; we can find only one of those texts. This version corrects that.

- **MiCA itself**, Regulation (EU) 2023/1114, read article by article in the rulebooks that ESMA and the EBA publish (consolidated text of 9 January 2024). Fifteen articles were compared word for word in both; they are the same.
- **AFM** (Netherlands): report on 33 licensed firms, April 2026, and study, January 2025. The Slovak central bank tells its firms to use the 2026 report too.
- **FIN-FSA** (Finland): review of the marketing of all firms licensed by September 2025, dated 29 May 2026.
- **ESMA**: statement of 11 July 2025 on services outside MiCA; questions and answers 2404, 2552, 2607, 2654, 2883; guidelines ESMA35-1872330276-2030 on firms from outside the EU.
- **FMA** (Austria): page on unintentional offers; two fines under Article 7 (August and November 2026).
- **NBS** (Slovakia), **MNB** (Hungary), **CSSF** (Luxembourg), **CBI** (Ireland): notes named in the rules. **MFSA** (Malta): read through BDO Malta only.
- **Consumer and email law**: Directives 2005/29/EC, 2002/58/EC and 2000/31/EC (through the Irish law that carries it out), and the GDPR. Directives work through the law of each country; the details differ.

The full list with links and read dates is in `known-texts.csv` in this folder.

**National rules on top, not checked by this pack:** Belgium keeps its own advertising rule for crypto outside MiCA; France has a stricter law on sponsorship, lead adverts and influencers since 1 July 2026 (read through a law firm); Ireland has applied parts of its Consumer Protection Code to MiCA services since 30 December 2024 (look up the version in force). The UK, Dubai, Singapore and the US have packs of their own.

---

## The 40 rules

Rules 1–5 are the public version (on `northpoint.fi/check/mica`). The numbers 7, 8, 17, 19, 24, 25, 26, 30, 31, 34, 35, 37 and 40 belonged to rules of version 1; they are retired and are not used again. Rules 41–53 are new in version 2.

### CATEGORY A — Risk warnings (rules 1, 6, 9, 36)

#### Rule 1 — A risk warning that names the loss
- **Binds:** Providers. For a token offer MiCA has no separate duty to warn; there we lean on “not misleading”.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(3) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: AFM report, April 2026, page 8; FIN-FSA review, May 2026, pages 8 and 17
- **Words of the law:** “Crypto-asset service providers shall warn clients of the risks associated with transactions in crypto-assets.” (MiCA Article 66)
- **Severity:** FAIL (a provider names a benefit of a crypto-asset or a service and no risk warning stands in the asset, nor, for a small ad, on the page it opens); FLAG (there is a warning, but it does not say that money can be lost; or a token offer has none); PASS (pure brand advert that names no product or service)
- **Check:** The duty to warn clients is law. That every advert which names a benefit carries the warning is how the Dutch and the Finnish supervisor read it. Look for words that say what can go wrong: you can lose some or all of the money you put in. These do NOT count as a warning: the word “risk” alone, “investing involves risk” (the Dutch supervisor calls that too general), “not financial advice”, “DYOR”. A sentence about past returns is rule 5, not this rule.
- **Rewrite pattern:** *"Crypto-assets can lose all their value. You can lose all the money you put in."* Add, where it is true: *"There is no deposit guarantee and no investor compensation scheme."*

#### Rule 6 — Where the warning stands and how large it is
- **Binds:** Providers. For token offers: our reading of “clear”.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2); MiCA Article 66(3) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: AFM report, April 2026, pages 8–9; FIN-FSA review, May 2026, page 17; MFSA letter, May 2025 (read through BDO Malta), point 2
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FLAG
- **Check:** The warning stands beside the benefit it belongs to, and can be read on a phone without a search. Flag: only in the footer, in tiny or pale letters, or far from the product. MiCA sets no letter size and does not say “first screen”; never write that it does. The Dutch supervisor finds letters at least as large as most of the text appropriate. The Finnish one writes that a single notice in a place that is hard to find does not meet the rules.
- **Rewrite pattern:** Move the warning into the block with the headline or the rate. Give it the size and colour of the body text.

#### Rule 9 — The warning is in the language of the advert
- **Binds:** Advice for everyone.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: we found no article of MiCA that sets the language of an advert · Nearest text: AFM report, April 2026, page 2 (understandable for the target market)
- **Severity:** FLAG at most
- **Check:** The advert is in German, the warning in English: say so. Also check that the page in every language has the warning, not only the first one.
- **Rewrite pattern:** Translate the warning and have a native speaker read it.

#### Rule 36 — Short formats: the warning is in the ad itself
- **Binds:** Providers. For token offers: our reading of “clear”.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2); MiCA Article 66(3) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: AFM report, April 2026, page 8; FIN-FSA review, May 2026, page 8
- **Words of the law:** “Crypto-asset service providers shall warn clients of the risks associated with transactions in crypto-assets.” (MiCA Article 66)
- **Severity:** FLAG (the warning stands only behind the click, the code or the caption); if it stands nowhere, that is rule 1
- **Check:** Banner, search ad, push message, in-app note, email, story, video, poster with a QR code. If it names a benefit, the risk stands in the same ad, not only behind the click, the code or the caption. In a video the warning is spoken or stays on screen long enough to be read. How many seconds is our advice; we know no text that sets a number.
- **Rewrite pattern:** Short form for small spaces: *"Risk: you can lose all your money."* Link the long form.

### CATEGORY B — Claims (rules 2, 3, 10, 11, 12, 13, 14, 53)

#### Rule 2 — No promise of a return or of safety
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b) · Stablecoins: MiCA Article 29(1)(b); MiCA Article 53(1)(b) · Supervisors: AFM report, April 2026, page 7; FIN-FSA review, May 2026, pages 12–15
- **Words of the law:** “shall not, deliberately or negligently, mislead a client in relation to the real or perceived advantages of any crypto-assets” (MiCA Article 66)
- **Case:** Italy, 28 May 2025: an influencer was fined EUR 5,000 under consumer law, among other points for promising easy and safe income (AGCM case PS12818).
- **Severity:** FAIL (“guaranteed”, “risk-free”, “you cannot lose”, “certain” about a return or the money put in); FLAG (“safe”, “secure”, “savings”, “passive income”, “with confidence” about buying or investing, with no word on what is meant)
- **Check:** Read what the word is about. “Assets are held in cold storage” is about custody and passes. “Buy crypto safely” is about buying and flags. The word “safe” is not banned; the supervisors ask for the explanation beside it.
- **Rewrite pattern:** Say what is safe and what is not: *"Your coins are held apart from our own assets. Their price can still fall to zero."* Use “may earn”, never “earn” with a fixed figure.

#### Rule 3 — “Best”, “first”, “cheapest”: a basis and a date
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Our reading
- **Citation:** Basis: a general article, our own reading of it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b) · Supervisors: AFM report, April 2026, page 7 (comparisons between providers) · Consumer law: Directive 2005/29/EC, Article 6(1)
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FLAG
- **Check:** “World’s leading”, “number 1”, “lowest fees”, “most trusted”, “safest”. Ask: compared with whom, on what day, says who? We know of no fine and no letter for the word “best” alone. The Dutch supervisor has written what a comparison must show: the basis, why these firms were chosen, and data that are up to date.
- **Rewrite pattern:** Drop the word, or add the proof: *"Lowest trading fee of the five Dutch providers we compared on [date] (table)."*

#### Rule 10 — Numbers carry a date and a source
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Our reading
- **Citation:** Basis: a general article, our own reading of it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b) · Supervisors: AFM report, April 2026, page 7 (comparisons up to date); FIN-FSA review, May 2026, page 14 (period and source of returns) · Consumer law: Directive 2005/29/EC, Article 6(1) and Annex I, points 23b and 23c (reviews)
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FLAG; FAIL if the number is false, or if reviews are invented or shown as checked when nobody checked them
- **Check:** Users, volume, assets, rates, ratings. A reader must be able to see from when the number is and where it comes from. For users and volume no supervisor text asks for the date; it is our reading of “clear”. For ratings: name the site and the date.
- **Rewrite pattern:** *"200,000 customers (own count, 30 November 2026)."* *"4.5 of 5 on Trustpilot, 1,240 reviews, 1 December 2026."*

#### Rule 11 — Gains are shown together with losses
- **Binds:** Providers. For token offers: our reading of “fair”.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2); MiCA Article 66(3) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: AFM report, April 2026, pages 8 and 13; FIN-FSA review, May 2026, pages 13 and 15; ESMA Q&A 2607 (costs of staking)
- **Words of the law:** “shall not, deliberately or negligently, mislead a client in relation to the real or perceived advantages of any crypto-assets” (MiCA Article 66)
- **Severity:** FLAG
- **Check:** Every time a gain, a rate or a reward is named, the risk is named with it. For staking also: what the firm keeps as a fee, that the rate can change, how long the coins are locked.
- **Rewrite pattern:** *"Up to X % a year before our fee of Y %. The rate changes. The coins can lose value, and you wait Z days to get them back."*

#### Rule 12 — Fast and easy is not the headline
- **Binds:** Providers.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Supervisors: FIN-FSA review, May 2026, pages 4 and 12 · Consumer law: Directive 2005/29/EC, Article 6(1)
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FLAG; FAIL if the stated time is not true
- **Check:** “Start in one minute”, “instant”, “earn while you sleep”, “set and forget”. The Finnish supervisor writes that a focus on ease, speed and safety can lead clients to decide without thinking. Speed may be stated as a fact; it should not stand in place of the risk.
- **Rewrite pattern:** Give the usual time with a limit: *"Most accounts are opened within a day."* Put the risk warning beside it.

#### Rule 13 — Not money in the bank, not savings
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b) · Stablecoins: MiCA Article 48(2); MiCA Article 51(4) · Supervisors: AFM report, April 2026, page 7
- **Words of the law:** “E-money tokens shall be deemed to be electronic money.” (MiCA Article 48)
- **Severity:** FAIL (a crypto-asset or an account is called a deposit, or is said to be covered like one); FLAG (“savings”, “like cash”, “digital dollars” for a token that is not an e-money token)
- **Check:** Careful with e-money tokens: the law itself says that they are electronic money, so that name is right for them. They are still not a bank deposit: their white paper must warn that no deposit guarantee and no investor compensation covers them.
- **Rewrite pattern:** *"[Token] is a crypto-asset. It is not a bank deposit and no deposit guarantee covers it."*

#### Rule 14 — What is said about the licence and the supervisor is true and exact
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(e); MiCA Article 8(3) · Everyone: MiCA Article 59(5) · Supervisors: FIN-FSA review, May 2026, page 13; ESMA statement, 11 July 2025, page 2 · Consumer law: Directive 2005/29/EC, Annex I, point 4
- **Words of the law:** “has been approved, endorsed or authorised by a public or private body when he/it has not” (Directive 2005/29/EC, Annex I)
- **Severity:** FAIL (says or hints that an authority approved the product, the token or the advert; claims a licence the firm does not hold); FLAG (the licence is the sales argument; “regulated” with no company and no authority named; “regulated in 12 countries” with no list)
- **Check:** Authorities do not approve crypto adverts. A licence is for the firm, not for the coin. Naming the authority is allowed; the Finnish supervisor says so, and adds that stressing it may mislead. A “MiCA-approved” badge fails.
- **Rewrite pattern:** *"[Company] is authorised by [authority] as a crypto-asset service provider under MiCA."* One line, in the footer or the “about” block, not in the headline.

#### Rule 53 — One token described: facts apart from opinion
- **Binds:** Providers that describe tokens they serve.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 3(1), point (12) (what an offer to the public is) · Supervisors: FMA page on unintentional offers, sections 1 and 2; FIN-FSA review, May 2026, pages 13–15
- **Words of the law:** “a communication to persons in any form, and by any means, presenting sufficient information on the terms of the offer” (MiCA Article 3)
- **Severity:** FLAG
- **Check:** Praise for a single coin can turn a product page into a public offer, and then a white paper and rules 41 to 44 come into play (Austrian supervisor). Flag comparisons and superlatives about a coin (“faster than Bitcoin” is the authority’s own bad example), promises of the project repeated as facts, and views that are not marked as views. A price alone is not an offer.
- **Rewrite pattern:** *"[Project] says that it is building …"* instead of *"[Project] is …"*. Beside the text: what you checked before listing, that you do not endorse the project, and that no white paper exists if that is so.

### CATEGORY C — Past and future returns (rules 5, 15, 16)

#### Rule 5 — Past returns carry the statement
- **Binds:** Providers. For token offers: our reading.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: FIN-FSA review, May 2026, page 14
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FAIL (a provider shows past returns and nothing says that they do not allow reliable conclusions about future ones); FLAG (the statement is there but far away; or a token offer lacks it)
- **Check:** Any past return: “returned 340 % in 2024”, “3x”, a price chart in an advert. MiCA has no set sentence. The Finnish supervisor writes that marketing with historical returns must also say this. We have not seen the same words from another supervisor.
- **Rewrite pattern:** *"Past returns do not allow reliable conclusions about future returns."* In the same block as the figure.

#### Rule 15 — Past returns: a fair period, the source, the costs
- **Binds:** Providers. For token offers: our reading.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(b), our reading · Supervisors: AFM report, April 2026, page 7; AFM study, January 2025, page 4; FIN-FSA review, May 2026, page 14
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Severity:** FLAG
- **Check:** The period is long enough to be typical and does not leave out the losses. The page names the period and the source and says whether fees are taken off. The same goes for “if you had invested 1,000 in 2017”.
- **Rewrite pattern:** *"1 January 2020 to 30 June 2026, source: [name], before fees of X %. In 2022 the value fell by Y %."*

#### Rule 16 — Forecasts: the reasons and the doubts
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Token offers: MiCA Article 6(4) (white paper); MiCA Article 7(1)(c) · Supervisors: FIN-FSA review, May 2026, page 13
- **Words of the law:** “shall not contain any assertions as regards the future value of the crypto-asset, other than the statement referred to in paragraph 5” (MiCA Article 6)
- **Severity:** FLAG; FAIL if the forecast is shown as certain (rule 2)
- **Check:** “Will reach 100,000”, “expected return 12 %”, “the next big thing”. For a token with a white paper: the paper itself may say nothing about the future value except that it may be lost in part or in full. So an advert that says more cannot be in line with it (our reading). Services: say why, and what could go wrong.
- **Rewrite pattern:** Take the forecast out. Or: *"Our analysts expect … because … This may turn out wrong if …"*

### CATEGORY D — Who speaks and who paid (rules 4, 18, 20, 22, 39, 52)

#### Rule 4 — Recognisable as marketing
- **Binds:** Providers, and everyone who markets a token.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(a) · Stablecoins: MiCA Article 29(1)(a); MiCA Article 53(1)(a) · Consumer law: Directive 2005/29/EC, Article 7(2) and Annex I, point 11; Directive 2000/31/EC (read through Irish S.I. No. 68/2003), regulation 8(1)(a)
- **Words of the law:** “the marketing communications are clearly identifiable as such” (MiCA Article 7)
- **Severity:** FAIL (paid text looks like news, research or a private opinion); FLAG (a press release or “guide” that sells a product and does not say who speaks)
- **Check:** The firm’s own website, app and account are clear from the context (our reading). The test is for everything that looks like something else: sponsored articles, “research”, rankings, podcasts, press releases with a call to buy.
- **Rewrite pattern:** Start with “Advertisement” or “Paid by [company]”. Split a press release that sells: the news in one text, the offer in another.

#### Rule 18 — Paid posts and partner links are marked
- **Binds:** Providers for posts they pay for; the poster under consumer law.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(2) · Token offers: MiCA Article 7(1)(a) · Supervisors: FIN-FSA review, May 2026, pages 8 and 15; NBS note, 21 March 2025; ESMA factsheet for finfluencers (read through the FMA), 9 January 2026; CBI explainer on finfluencers · Consumer law: Directive 2005/29/EC, Article 7(2) and Annex I, point 11
- **Words of the law:** “information that is fair, clear and not misleading, including in marketing communications, which shall be identified as such” (MiCA Article 66)
- **Case:** Italy, 28 May 2025: one influencer fined EUR 5,000 (videos not marked, among other points), another closed his case with promises, both under consumer law (AGCM cases PS12818 and PS12817).
- **Severity:** FAIL (a paid post, a referral link or a partner code with no mark)
- **Check:** The mark stands at the start, before the link, and names the firm whose service is sold. Money, free products, a share of fees and a referral bonus all count. The Slovak central bank writes that the provider answers when an influencer it works with misleads clients; the Finnish supervisor writes that a firm cannot hand this responsibility to someone else.
- **Rewrite pattern:** *"Advertisement for [company]. You can lose all your money."* For links: *"Partner link: I am paid if you sign up."*

#### Rule 20 — The company behind the brand is named
- **Binds:** Everyone who sells online. This is national e-commerce law, not MiCA Article 66.
- **Basis:** Law
- **Citation:** Basis: law · Consumer law: Directive 2000/31/EC (read through Irish S.I. No. 68/2003), regulations 7(1) and 8(1)(b) · Supervisors: MFSA letter, May 2025 (read through BDO Malta), point 2 (Malta: on the homepage); AFM report, April 2026, page 13 (which entity gives which service)
- **Words of the law:** “where the activity is subject to an authorisation scheme, the particulars of the relevant supervisory authority” (Irish S.I. No. 68/2003, regulation 7(1)(f), which carries out Directive 2000/31/EC)
- **Severity:** FLAG (the brand name stands alone on the page read); FAIL only when the whole site was read and the company, its address or its supervisory authority is nowhere
- **Check:** Name of the company, address, email, register number, and the authority that licensed it. The law asks that they are easy to reach at all times; it does not say “homepage”. The Maltese supervisor is the only one we know that asks for the homepage. Never write that Article 66 asks for this. For a token offer see rule 42.
- **Rewrite pattern:** *"[Brand] is run by [company], [address], register no. [X], authorised by [authority] as a crypto-asset service provider."*

#### Rule 22 — Own token: the firm’s interest stands beside it
- **Binds:** Providers, offerors and issuers of asset-referenced tokens.
- **Basis:** Our reading
- **Citation:** Basis: a general article, our own reading of it · Providers: MiCA Article 72(2) · Token offers: MiCA Article 14(1), point (c) · Stablecoins: MiCA Article 32(3) · Everyone: MiCA Article 91(3), point (c)
- **Words of the law:** “without having simultaneously disclosed that conflict of interest to the public in a proper and effective way” (MiCA Article 91)
- **Severity:** FLAG
- **Check:** An exchange that markets its own token, a fund that praises a coin it holds, an influencer who owns the coin. The law asks for the general notice on the website (rule 46). That it also belongs beside the advert is our reading. One case is law for everyone: whoever voices an opinion on a coin he holds and profits from the effect must show that interest at the same time.
- **Rewrite pattern:** *"[Token] is issued by our group. We earn when you buy it."*

#### Rule 39 — A written agreement with every influencer
- **Binds:** Advice for providers.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: the Finnish supervisor recommends it · Nearest text: FIN-FSA review, May 2026, pages 8, 11 and 12; MiCA Article 68(4)
- **Severity:** FLAG at most
- **Check:** For contracts and briefings. The agreement says: mark the post, name the firm, name the risk of loss with every benefit, words that are not allowed, approval before the post goes out, a look afterwards, correction at once, a copy kept.
- **Rewrite pattern:** Use an annex with these eight points and a contact who approves within a day.

#### Rule 52 — No door to firms without a licence
- **Binds:** Providers, banks, publishers and events that show crypto firms.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Everyone: MiCA Article 59(1); MiCA Article 61(1) · Supervisors: ESMA guidelines ESMA35-1872330276-2030, paragraph 22; MNB notice, April 2026, part II
- **Words of the law:** “regardless of the means of communication used for the solicitation, promotion or advertising in the Union” (MiCA Article 61)
- **Case:** France, December 2026: an event organiser was fined EUR 375,000 for sponsor logos that linked to platforms without the French licence. French consumer law, not MiCA; read through two other publishers.
- **Severity:** FLAG (logo, link, referral or sponsor slot for a crypto firm that is not in ESMA’s register); send to counsel if the reader is a bank, a payment firm or an investment firm that passes clients on
- **Check:** Look up every crypto firm whose logo or link stands on the page. For firms outside the EU a partner who shows their logo or takes any reward can count as acting for them. EU banks, investment firms and payment firms should not pass clients on to them. France has its own, stricter law on sponsorship.
- **Rewrite pattern:** Remove the link, or link the licensed EU company of the group and note the day you checked the register.

### CATEGORY E — Marketing of a token (rules 41, 42, 43, 23, 44, 29)

#### Rule 41 — The sentence of Article 7(1)(e), word for word
- **Binds:** Offerors, persons seeking admission to trading and platform operators. Not for asset-referenced or e-money tokens, and not for a provider’s own services.
- **Basis:** Law
- **Citation:** Basis: law · Token offers: MiCA Article 7(1)(e); MiCA Article 4(1)(e); MiCA Article 4(3); MiCA Article 4(4); MiCA Article 143(2) · Supervisors: ESMA Q&A 2654; ESMA Q&A 2552 (answer of the Commission)
- **Words of the law:** “the marketing communications contain the following clear and prominent statement” (MiCA Article 7)
- **Case:** Austria, 14 August 2026: a licensed crypto firm was fined EUR 70,000 for several points together; this sentence was missing. The order is final. Since 1 October 2026 the FMA reviews, at the firm’s request, whether it was allowed to publish the notice.
- **Severity:** FAIL (missing, shortened or reworded in any marketing of a token offer or a listing)
- **Check:** The sentence stands clearly and prominently in every advert, post, page and email: *“This crypto-asset marketing communication has not been reviewed or approved by any competent authority in any Member State of the European Union. The offeror of the crypto-asset is solely responsible for the content of this crypto-asset marketing communication.”* Someone who asks for the listing writes “person seeking admission to trading” in place of “offeror”; a platform writes “operator of the trading platform”. It also applies to small offers that need no white paper. It applies to adverts since 30 December 2024 for tokens that were traded before that day. It does not apply to offers that Article 4(3) leaves out, for example tokens given away without asking for personal data, as long as no listing is announced. It does not apply to tokens without an issuer that can be named, such as Bitcoin.
- **Rewrite pattern:** Copy the sentence. Do not shorten it, not even in a post.

#### Rule 42 — White paper, website, telephone and email
- **Binds:** Offerors, persons seeking admission, platform operators; issuers of stablecoins.
- **Basis:** Law
- **Citation:** Basis: law · Token offers: MiCA Article 7(1)(d) · Stablecoins: MiCA Article 29(1)(d); MiCA Article 53(1)(d)
- **Words of the law:** “as well as a telephone number and an email address to contact that person” (MiCA Article 7)
- **Case:** Same Austrian case as rule 41: telephone number and email address were missing.
- **Severity:** FAIL (any of the four is missing); FLAG (the offer needs no white paper: then check the three contact details, our reading)
- **Check:** Four things in every advert: it says that a white paper has been published; the website; a telephone number; an email address.
- **Rewrite pattern:** *"The white paper for [token] is published at [website]. Contact: [telephone], [email]."*

#### Rule 43 — Nothing goes out before the white paper
- **Binds:** Offerors, persons seeking admission, platform operators; issuers of stablecoins.
- **Basis:** Law
- **Citation:** Basis: law · Token offers: MiCA Article 7(2); MiCA Article 8(5) · Stablecoins: MiCA Article 29(6); MiCA Article 53(6)
- **Words of the law:** “no marketing communications shall be disseminated prior to the publication of the crypto-asset white paper” (MiCA Article 7)
- **Case:** Same Austrian case as rule 41: a marketing communication was issued before the required white paper.
- **Severity:** FAIL (marketing for the token carries an earlier date than the publication of the white paper); FLAG (a waiting list, countdown or “coming soon” post without a published paper)
- **Check:** Compare the date of each advert with the date on which the paper went public. For tokens other than stablecoins the authority gets the paper at least 20 working days before that. MiCA does not say what counts as marketing; that a teaser counts is our reading. Market soundings are allowed.
- **Rewrite pattern:** Hold the campaign until the paper is public, and keep the proof of the day.

#### Rule 23 — The advert says the same as the white paper
- **Binds:** Offerors, persons seeking admission, platform operators; issuers of stablecoins.
- **Basis:** Law
- **Citation:** Basis: law · Token offers: MiCA Article 7(1)(c); MiCA Article 12(1) · Stablecoins: MiCA Article 29(1)(c); MiCA Article 53(1)(c)
- **Words of the law:** “the information in the marketing communications is consistent with the information in the crypto-asset white paper” (MiCA Article 7)
- **Case:** Austria, 23 November 2026: a firm was fined EUR 50,000 because one marketing communication did not match the white paper. The order is final.
- **Severity:** FAIL (a fact in the advert contradicts the paper: supply, rights, dates, risks, use of funds); FLAG (a claim in the advert that the paper does not mention)
- **Check:** Put both texts side by side. The law says “consistent”; it does not say that every sentence must stand in the paper. Risks count too: a paper with five risks and an advert that says “stable and secure” contradict each other. Without the paper this rule cannot be read: say so. If the facts have changed, the paper is changed and notified first.
- **Rewrite pattern:** Use the words of the paper for supply, rights and dates. Change the paper first, then the advert.

#### Rule 44 — The adverts stand on the offeror’s own website
- **Binds:** Offerors and persons seeking admission; issuers of stablecoins.
- **Basis:** Law
- **Citation:** Basis: law · Token offers: MiCA Article 9(1) · Stablecoins: MiCA Article 29(3); MiCA Article 53(3)
- **Words of the law:** “Marketing communications and any modifications thereto shall be published on the issuer’s website.” (MiCA Article 53)
- **Severity:** FLAG (we did not find them there; ask the client); FAIL only when the client confirms that they are not published
- **Check:** Look for a page with the white paper and the marketing texts, with dates. For tokens under Title II both stay online for as long as the public holds the coins.
- **Rewrite pattern:** One page “White paper and marketing” with every version and its date.

#### Rule 29 — The right to get the money back is stated
- **Binds:** Issuers of stablecoins and others who offer them with the issuer’s consent.
- **Basis:** Law
- **Citation:** Basis: law · Stablecoins: MiCA Article 53(2) (e-money tokens); MiCA Article 29(2) (asset-referenced tokens); MiCA Article 49(4); MiCA Article 49(6); MiCA Article 39(1) · Supervisors: EBA Q&A 2025_7457
- **Words of the law:** “have a right of redemption against the issuer at any time and at par value” (MiCA Article 53)
- **Severity:** FAIL (missing, or weakened by conditions, minimum amounts or fees in the same sentence)
- **Check:** E-money token: at any time and at par value. Asset-referenced token: at any time (not “at par”). Neither may charge a fee for it. The conditions belong in the white paper, not in this sentence. An exchange that promotes the token may count as offering it; the Commission says that this is judged case by case.
- **Rewrite pattern:** E-money token: *"Holders of [token] have a right of redemption against [issuer] at any time and at par value."* Asset-referenced token: *"… against [issuer] at any time."*

### CATEGORY F — Stablecoins (rules 27, 28, 49, 50)

#### Rule 27 — “1:1 backed”, “fully reserved”
- **Binds:** Issuers of stablecoins, and providers that repeat the claim.
- **Basis:** Law
- **Citation:** Basis: law · Stablecoins: MiCA Article 54 (e-money tokens); MiCA Article 36(1) (asset-referenced tokens); MiCA Article 53(1)(b); MiCA Article 29(1)(b) · Providers: MiCA Article 66(2)
- **Words of the law:** “at least 30 % of the funds received is always deposited in separate accounts in credit institutions” (MiCA Article 54)
- **Severity:** FAIL (the claim says more than the reserve or the law gives); FLAG (no link to the latest proof)
- **Check:** E-money token from an e-money institution: at least 30 % of the money received lies in separate accounts at banks, the rest in secure, low-risk assets in the same currency. Asset-referenced token: a reserve kept apart from the issuer’s own assets. “All cash in the bank” is wrong for a token that holds bonds.
- **Rewrite pattern:** *"For every [token] we hold [what], at [where]. Latest report: [link, date]."* Do not add “in line with MiCA”.

#### Rule 28 — “Stable” says how, and that it can break
- **Binds:** Issuers of stablecoins, and providers that sell them.
- **Basis:** Our reading
- **Citation:** Basis: a general article, our own reading of it · Stablecoins: MiCA Article 53(1)(b); MiCA Article 29(1)(b) · Providers: MiCA Article 66(2)
- **Words of the law:** “the information in the marketing communications is fair, clear and not misleading” (MiCA Article 53)
- **Severity:** FLAG
- **Check:** The law itself speaks of a token that “purports to maintain a stable value”, so the word is allowed. Flag it when nothing says what the value follows, who pays out, and that the price on an exchange can fall below it. Any day limit after a loss of the peg is our own yardstick, not a rule.
- **Rewrite pattern:** *"[Token] follows the euro. The issuer pays out one euro for each token. On an exchange the price can be lower."*

#### Rule 49 — No interest on stablecoins
- **Binds:** Issuers of stablecoins and providers.
- **Basis:** Law
- **Citation:** Basis: law · Stablecoins: MiCA Article 50(1); MiCA Article 40(1) · Providers: MiCA Article 50(2); MiCA Article 40(2) · Everyone: MiCA Article 50(3); MiCA Article 40(3)
- **Words of the law:** “Crypto-asset service providers shall not grant interest when providing crypto-asset services related to e-money tokens.” (MiCA Article 50)
- **Severity:** FAIL (a reward on an e-money token or asset-referenced token that grows with the time it is held); FLAG (any other reward on a stablecoin, or a lending product built on one: send to counsel)
- **Check:** “4 % a year on your digital dollars”, “hold and earn” on a euro token. The law counts any benefit linked to the length of holding as interest, also when a third party pays it. Which lending or staking products fall outside is a question for counsel.
- **Rewrite pattern:** Take the rate out of the advert until counsel has looked at the product.

#### Rule 50 — Only stablecoins from an authorised issuer
- **Binds:** Everyone who offers or lists a stablecoin in the EU, and providers.
- **Basis:** Law
- **Citation:** Basis: law · Stablecoins: MiCA Article 48(1); MiCA Article 48(4); MiCA Article 16(1); MiCA Article 16(2) · Supervisors: ESMA Q&A 2404 (answer of the Commission); FMA page on unintentional offers, section 3
- **Words of the law:** “A person shall not make an offer to the public … of an e-money token, within the Union, unless that person is the issuer” (MiCA Article 48)
- **Severity:** FAIL (an advert or page for EU readers invites them to buy a stablecoin whose issuer is not authorised in the EU)
- **Check:** Check the issuer in ESMA’s register on the day. Small issuers can be exempt from the licence, not from the white paper; ask for the proof. In October 2026 ESMA asked providers to end services with such tokens within three months of 8 October 2026 (told by the Austrian supervisor); that is 8 January 2027 by our count.
- **Rewrite pattern:** Take the token out of the campaign for EU countries.

### CATEGORY G — What a licensed provider shows on its website (rules 21, 45, 46, 47, 48)

#### Rule 21 — Fees: easy to find, complete beside the claim
- **Binds:** Providers.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(4); MiCA Article 66(2) · Supervisors: AFM report, April 2026, pages 7 and 10–12; FIN-FSA review, May 2026, pages 18–19
- **Words of the law:** “make their policies on pricing, costs and fees publicly available, in a prominent place on their website” (MiCA Article 66)
- **Severity:** FAIL (no fee information on the public website; or “free”, “zero commission” while other costs apply and are not named); FLAG (more than one click from the homepage, or two through a menu; only in the terms or a help page; the spread is not named)
- **Check:** Two tests. The page: one place with all fees, reached from the homepage by a link that says “fees” or “costs”. The claim: “no commission” names what else is charged, spread included. The number of clicks is the Dutch supervisor’s reading of “prominent”; MiCA gives no number.
- **Rewrite pattern:** Footer and menu link “Fees”. *"No commission. Our margin is included in the price: usually X %."*

#### Rule 45 — Links to the white papers
- **Binds:** Providers that run a trading platform, exchange crypto-assets, give advice or manage portfolios. Not custody or transfer alone.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(3) · Supervisors: ESMA Q&A 2654; ESMA Q&A 2552 (answer of the Commission); FIN-FSA review, May 2026, pages 16–17
- **Words of the law:** “shall provide their clients with hyperlinks to any crypto-asset white papers for the crypto-assets” (MiCA Article 66)
- **Severity:** FLAG (tokens are offered and the public pages show no link to a white paper that ESMA’s register holds; or the link leads to the project’s first paper, a dead page or another coin)
- **Check:** Open the links. Compare with ESMA’s register. The law does not say “homepage”: the links may stand in the app or at the order, so ask before you call it missing. No paper is needed for a token without an issuer that can be named: never flag a missing Bitcoin link.
- **Rewrite pattern:** A table: coin, white paper (link), who filed it, date. For the others: *"No white paper is registered for this coin."*

#### Rule 46 — Conflicts of interest are published
- **Binds:** Providers.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 72(2); MiCA Article 72(3) · Supervisors: MFSA letter, May 2025 (read through BDO Malta), point 5
- **Words of the law:** “in a prominent place on their website, disclose to their clients and prospective clients the general nature and sources of conflicts of interest” (MiCA Article 72)
- **Severity:** FAIL (the whole site was read and nothing is there); FLAG (only inside the terms or a PDF without a clear link)
- **Check:** A short text, in a prominent place on the website, that names the kinds and sources of conflict and what the firm does about them: own trading, own token, listing fees, payments from partners, one group with several roles.
- **Rewrite pattern:** Footer link “Conflicts of interest” to one page that a client can understand.

#### Rule 47 — Climate information for each coin
- **Binds:** Providers.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(5) · Supervisors: MFSA letter, May 2025 (read through BDO Malta), point 6
- **Words of the law:** “make publicly available, in a prominent place on their website, information related to the principal adverse impacts on the climate” (MiCA Article 66)
- **Severity:** FAIL (the whole site was read and nothing is there); FLAG (hard to find, or some coins are missing)
- **Check:** Information on the energy use and other effects of the way each coin is produced, for every coin the firm serves, in a prominent place. A set form exists (Delegated Regulation (EU) 2025/422); we have not read it, so do not judge the form.
- **Rewrite pattern:** Footer link “Climate information” to a table with one row for each coin.

#### Rule 48 — Licensed and other services are kept apart
- **Binds:** Providers.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 66(1); MiCA Article 66(2); MiCA Article 59(6) · Supervisors: ESMA statement, 11 July 2025, pages 2–3; AFM report, April 2026, page 13; FIN-FSA review, May 2026, page 20; ESMA Q&A 2883 (lending)
- **Words of the law:** “such authorisations specify the crypto-asset services that crypto-asset service providers are authorised to provide” (MiCA Article 59)
- **Severity:** FAIL (a service is advertised as licensed when it is not, or a crypto-asset service that the firm’s licence does not name); FLAG (staking, lending, DeFi or NFTs on the same page with no word on their status)
- **Check:** Compare the services on the page with the services in the firm’s row of ESMA’s register. Then look at staking, lending and similar: does the page say that MiCA does not cover them, and which company offers them? ESMA wants separate sections, and no use of the licence to sell the rest.
- **Rewrite pattern:** *"Staking is not one of the licensed services under MiCA. The protection of our licence does not fully cover it."* Beside the offer, not in the terms.

### CATEGORY H — Offers, countries and channels (rules 32, 33, 38, 51)

#### Rule 32 — Where the service is offered
- **Binds:** Providers.
- **Basis:** Law
- **Citation:** Basis: law · Providers: MiCA Article 59(7); MiCA Article 65(1); MiCA Article 65(4); MiCA Article 66(2) · Consumer law: Directive 2005/29/EC, Annex I, point 9
- **Words of the law:** “creating the impression that a product can legally be sold when it cannot” (Directive 2005/29/EC, Annex I)
- **Severity:** FAIL (“available in the whole EU” while the register names fewer countries); FLAG (no list of countries; our advice)
- **Check:** The register shows the countries that were notified. No host country has to “accept” anything: the firm may start when its own authority tells it that the notice was passed on, or 15 calendar days after filing. A list of countries where the service is not offered is good practice, not a duty.
- **Rewrite pattern:** *"Available in: [countries]. Not offered to residents of: [countries]."*

#### Rule 33 — Firms without an EU licence do not advertise in the EU
- **Binds:** Firms that are not authorised in the EU, and whoever advertises for them.
- **Basis:** Law
- **Citation:** Basis: law · Everyone: MiCA Article 59(1); MiCA Article 59(5); MiCA Article 61(1); MiCA Article 61(2) · Supervisors: ESMA guidelines ESMA35-1872330276-2030; CSSF notice, 2 July 2026; MNB notice, April 2026, parts I and II
- **Words of the law:** “solicits clients or prospective clients in the Union, regardless of the means of communication used” (MiCA Article 61)
- **Severity:** FAIL (adverts, pages, influencers or events aimed at clients in the EU by a firm that is neither authorised nor, as a bank, investment firm or similar, allowed under Article 59(1), point (b))
- **Check:** Signs: a page in a local language with local prices, adverts set to EU countries, EU influencers, sponsorship, app store pages for EU countries. A sentence such as “not for EU residents” or “you came to us yourself” does not help if the facts say otherwise. That a site can be opened from the EU is not enough by itself (our reading).
- **Rewrite pattern:** Get the licence, or stop: block EU countries in ad settings, app stores and sign-up, and keep proof.

#### Rule 38 — Marketing by email
- **Binds:** Everyone who sends it.
- **Basis:** Law
- **Citation:** Basis: law · Consumer law: Directive 2002/58/EC, Article 13(1), 13(2), 13(4) and 13(5); Regulation (EU) 2016/679, Articles 7(3), 7(4) and 21(2)–(4) · Providers: MiCA Article 66(2)
- **Words of the law:** “which do not have a valid address to which the recipient may send a request that such communications cease” (Directive 2002/58/EC, Article 13(4))
- **Severity:** FAIL (no way to say no in the message; hidden sender; no consent where the law of the country asks for it, and no earlier purchase); FLAG (consent tied to opening an account; subject line that hides the advert)
- **Check:** To a private person: consent first. The one exception is the firm’s own customers, for its own similar services, if they could say no when they gave the address and can say no in every message. To a company: each country decides (Article 13(5)). Many allow a first mail with a clear label, the sender and a free way to say no; Spain, Italy, the Netherlands, Denmark, Germany, the Czech Republic and Malta want consent (the laws are named in the GDPR pack, rule 34). Rules 1, 2 and 11 apply to the text as well. For the full check use the GDPR pack.
- **Rewrite pattern:** Footer: *"You get this because … Unsubscribe with one click."* Sender: the company’s name.

#### Rule 51 — Bonuses, “free” and time limits
- **Binds:** Providers.
- **Basis:** Supervisor
- **Citation:** Basis: a general article, as named supervisors read it · Providers: MiCA Article 66(2) · Supervisors: AFM report, April 2026, page 7; AFM study, January 2025, page 4; MFSA letter, May 2025 (read through BDO Malta), point 4 · Consumer law: Directive 2005/29/EC, Annex I, points 7 and 20; Directive 2000/31/EC (read through Irish S.I. No. 68/2003), regulation 8(1)(d)
- **Words of the law:** “Falsely stating that a product will only be available for a very limited time” (Directive 2005/29/EC, Annex I)
- **Severity:** FAIL (a deadline that is not real; “free” although the client must pay); FLAG (the conditions do not stand beside the offer; a bonus that few clients can reach)
- **Check:** Welcome bonus, cashback, “no fees until Sunday”, countdowns. Who gets it, until when, how much trading it needs: beside the offer, not in the terms.
- **Rewrite pattern:** *"EUR 20 in bitcoin for new clients who buy for at least EUR 100 by 31 January 2027. One per person."*

---

## Output format

**Two renderings, ONE contract.** The rule set, the three severities and the
verdict vocabulary below are the same in both. Section 1 is authoritative
whenever a structured-output tool is offered; section 2 is how the same data is
written out when it is not. They never disagree — if they ever appear to, section
1 wins.

### 1. Structured-output tool offered (the NorthPoint engine path) — AUTHORITATIVE

If the request offers a `submit_audit` tool, return the audit ONLY by calling
that tool, exactly once, after running every rule in the pack. Emit nothing else:
no plaintext report, no operator's read, no audit-history row. Nothing outside
the tool call is read by the caller.

The tool input is exactly this shape, and these field names are the contract:

- `verdict` — string, exactly one of: `ALL CLEAR`, `ATTENTION`, `DO NOT SHIP`.
  `DO NOT SHIP` if any rule is `fail`; `ATTENTION` if any is `flag` and none is
  `fail`; otherwise `ALL CLEAR`. There is no other verdict vocabulary.
- `fail_count`, `flag_count`, `pass_count` — integers, minimum 0, counted over
  the `rules` array below.
- `rules` — array. **REQUIRED.** One entry for EVERY rule in the pack, including
  every rule that PASSED. Never omit it, never rename it (not `triggered_rules`,
  not `findings`), never send it as a JSON string, and never send only the
  failures. Each entry is an object:
  - `id` — string, kebab-case rule id. Required.
  - `title` — string, short rule title. Required.
  - `citation` — string, primary source citation. Required.
  - `status` — string, exactly one of `pass`, `flag`, `fail` (lower case).
    Required. All three are reportable severities: `pass` is a result to be
    returned, not an omission.
  - `message` — string, a one-to-three sentence finding for this rule. Required.
  - `evidence` — string, optional. The specific phrase that triggered the rule.
  - `suggestion` — string, optional. The suggested rewrite or remediation for
    this rule. Some callers gate the paid rewrite by dropping this property from
    the schema; when it is absent from the schema, omit it — never fold a rewrite
    into `message` to work around that.

### 2. No structured-output tool offered (the installed pack)

Render the same audit as a human report. Same rule set, same three
severities, same verdict vocabulary as section 1 — the audit-history row's
`rules` array carries EVERY rule that ran, including the ones that passed:

```
=== MICA AUDIT — {asset_id} ===
Asset type: {type}
Submitted: {timestamp UTC}
Jurisdictions: {target list, or "EU general" if unspecified}

VERDICT: {N FAIL · M FLAG · K PASS} — {ALL CLEAR | ATTENTION | DO NOT SHIP}

[For each rule that FAILED:]
  ❌ Rule {id} — {title}
    Citation: {citation}
    Triggered text: "{exact quote from asset}"
    Issue: {one-sentence summary}
    Suggested rewrite: {concrete text}

[For each rule that FLAGGED:]
  ⚠️ Rule {id} — {title}
    Citation: {citation}
    Triggered text: "{exact quote from asset}"
    Issue: {one-sentence summary}
    Suggested action: {concrete fix}

[Summary of PASSED rules — list them by id without elaboration]
  ✓ Rules {X, Y, Z, ...} — passed.

OPERATOR'S READ:
{1-3 sentences from Jukka's perspective. What's the headline takeaway? Is this defensible? What single change would have the highest impact?}

AUDIT-HISTORY ROW (JSON):
{
  "asset_id": "...",
  "submitted_at": "...",
  "asset_type": "...",
  "asset_excerpt": "(first 200 chars)",
  "verdict": "ALL CLEAR | ATTENTION | DO NOT SHIP",
  "fail_count": N,
  "flag_count": M,
  "pass_count": K,
  "rules": [{"id": ..., "title": ..., "citation": ..., "status": "pass|flag|fail",
             "message": ..., "evidence": ..., "suggestion": ...}, ...],
  "reviewer": "AI + Jukka stamp",
  "review_url": "https://northpoint.fi/check/mica/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: MiCA Marketing Self-Audit Pro v2.0.0 · 40 rules · MIT · northpoint.fi/skills/mica?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"MiCA Marketing Self-Audit Pro","version":"2.0.0","rules":40,"license":"MIT","url":"https://northpoint.fi/skills/mica?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all 40 rules and produces the analysis. Jukka reviews and stamps before delivery to the customer. The cases where the AI should explicitly flag for Jukka's attention:

1. **The asset is a token-launch landing page** (TGE, ICO, IDO, fair launch, airdrop landing). High-stakes; Jukka stamps every one.
2. **The asset triggers ≥3 FAILs.** Severity threshold for human review.
3. **Rule 49 or 50 triggers** (interest on a stablecoin, or a stablecoin without an authorised issuer). The answer changes the product, not only the text; the customer needs counsel.
4. **Rule 23 triggers.** The AI cannot compare an advert with a white paper that it does not have; Jukka confirms.
5. **The asset is an ad creative submitted to Meta/Google for review.** Platform policies overlay; Jukka reviews.
6. **The customer is in their first three weeks of using this pack.** Onboarding period — every audit gets human review for calibration.

For all other cases, the AI's output goes to the customer's Notion workspace + email digest within the SLA.

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output must include the standard disclaimer at the top.
- **Audit-history rows are evidence.** Every audit, regardless of outcome, is logged in the customer's Notion Audit History database, with the version of this pack.
- **A rule changes only with a text in hand.** Before a citation goes in, the text is opened, the place noted, and a row added to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the list again every three months.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
