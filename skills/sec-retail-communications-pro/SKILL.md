---
name: sec-retail-communications-pro
description: Full US retail-communications self-audit for cryptoasset marketing (securities, consumer protection, paid promotion, stablecoins). Invoke when your marketing reaches US consumers — landing page, ad, email, banner, X post, KOL contract, video script, app store listing, press release, token-sale page. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the statute, regulation or case it rests on, or says that it is our own reading.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.0.0
  authored: 2026-05-06
  published: 2026-09-03
  revised: 2026-12-25
  jurisdiction: United States
---

# US Retail Communications Self-Audit Pro — 25 Rules

Apply this skill when an asset can reach people in the US.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit an asset plus metadata: asset type, who speaks (issuer, exchange, broker-dealer, adviser, influencer), what is on offer (a token, a stablecoin, a tokenised security, a service), the route if securities are offered (registered, Rule 506(b), Rule 506(c), Regulation A, none), and the audience.

The model applies all 25 rules, classifies each as PASS / FLAG / FAIL, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the exact text or picture part, the citation, the suggested rewrite
3. **Stamped operator's read** (1–3 sentences from Jukka, if he is in the loop)
4. **Audit-history row** (JSON for Notion)

If the asset cannot reach the US, say “rule does not apply” and name every way in which US people could still see it.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who knows US advertising and securities rules.

**First ask what is on offer.**

| On offer | Rules |
|---|---|
| any product or service sold to consumers | 2, 5, 14, 26 to 29, 33 |
| a token sold with promises about the team’s work and profit | also 1, 3, 4, 9, 10 to 13, 15, 16, 22 |
| a tokenised share, bond or revenue share | also 3, 10 to 13, 15 to 17, 22 |
| a stablecoin | also 25, 30 |
| something sold by a member of FINRA | also 17, 24 |
| staking or an airdrop | also 31 |
| anything from a holder of New York’s licence, or open to New York | also 32 |

- **Words do not turn a token into a security.** In the view of the SEC (interpretation of 17 March 2026) most crypto assets are not securities themselves. The sale can be an investment contract when it comes with promises of essential work and profit. Some courts go further.
- **Consumer law holds always.** The FTC’s two crypto cases of 2023 were about false promises, not about securities.
- **Dates to watch.** The act on stablecoins takes effect on 18 January 2027 at the latest.

**What stands behind a rule.** Each rule carries its basis, and the finding must say it. In this pack: 19 law, 1 rule of FINRA, 4 reading of a named authority or court, 1 our reading.

**Severity.** FAIL only where words that the text asks for are missing or contradicted. “Our reading”, “Good practice” and “Not checked” are FLAG at most. PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads one asset from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text. If the asset has no instance of the trigger, the rule passes (note “rule does not apply”).
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once whether a point is law, a reading or our advice.
- **Never cite a text that is not on the list** in `known-texts.csv`. If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **A rule marked “not checked” gives no finding.** Name it in the report as not checked. **A rule marked “hold” gives a FLAG at most** until you have opened the named text once: for this version we could not open it at the authority itself, and the finding says so.

---

## Which texts stand behind the rules

- **Statutes, regulations, Supreme Court cases, New York’s rule**: read at the Legal Information Institute of Cornell Law School on 24 and 25 December 2026.
- **The interpretation of the SEC and the CFTC of 17 March 2026**: read through the law firm Paul, Weiss. The sites of the SEC, the CFTC and the Federal Register do not let our reader in.
- **FTC and FINRA**: read on their own sites.

What is not here: the SEC’s own case pages (so no list of celebrities), laws of the states apart from New York’s advert rule, tax, commodities law, any market-structure bill passed or pending in Congress: we did not look it up.

---

## The 25 rules

Rules 1 to 5 are the public version (on `northpoint.fi/check/sec`). The numbers 6, 7, 8, 18, 19, 20, 21, 23 belonged to rules of version 1; they are retired. The rules 26, 27, 28, 29, 30, 31, 32, 33 are new in version 2.

### CATEGORY A — Does the copy sell a token or an investment (rules 1, 2, 4, 9)

#### Rule 1 — Promises of the team’s work that will bring the profit
- **Binds:** Issuers of a token and everybody who speaks for them.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Court: SEC v. W.J. Howey Co., 328 U.S. 293 (1946) · Authority: SEC and CFTC interpretation, 17 March 2026 · Read through: Paul, Weiss memo on the interpretation
- **Exact words:** “invests his money in a common enterprise and is led to expect profits solely from the efforts of the promoter or a third party” (SEC v. W.J. Howey Co., 328 U.S. 293 (1946))
- **Severity:** FAIL (clear promise of work by the team, with detail, tied to a rising price); FLAG (roadmap beside “early holders benefit”)
- **Check:** The token itself is seldom a security in the view of the SEC. The sale of it is, when the issuer induces people to put money in with promises of essential work from which they would reasonably expect a profit. The clearer and more detailed the promise, the stronger the case. Some courts go further than the SEC and do not ask for an explicit promise. All four parts count: money, a common enterprise, an expected profit, others’ efforts.
- **Rewrite pattern:** Say what the network does today, and what exists: *"The network settles about [n] payments a day. Holding the token gives no right to income."* Keep the roadmap apart from any word about price.
- **Checked:** the interpretation was read through a law firm. Hold this rule at FLAG until you have opened it once.

#### Rule 2 — No promise of a price or a return
- **Binds:** Everybody who sells to people in the US.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 45(a)(1); 15 U.S.C. § 77q(a) · Court: SEC v. Edwards, 540 U.S. 389 (2004); United Housing Foundation v. Forman, 421 U.S. 837 (1975)
- **Exact words:** “An investment scheme promising a fixed rate of return can be an “investment contract”” (SEC v. Edwards, 540 U.S. 389 (2004))
- **Severity:** FAIL (“guaranteed”, “risk-free”, “will reach $1”, fixed yield as a promise); FLAG (price target, “passive income”, “to the moon”)
- **Check:** Two questions. Is the promise true and can it be shown (unfair and deceptive acts are banned for every business)? And does the promise turn the sale into an investment contract? People who buy to use a thing are in another place than people who are drawn by financial returns (Forman).
- **Rewrite pattern:** *"The rate was 3.9 % on 1 December 2026. It changes and can be zero. You can lose what you put in."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 4 — “Invest in our token”
- **Binds:** Issuers and exchanges.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · Our reading of: SEC v. W.J. Howey Co., 328 U.S. 293 (1946); SEC and CFTC interpretation, 17 March 2026
- **Severity:** FLAG
- **Check:** The word “invest” is not banned and does not decide the case. It helps to show what buyers were led to expect.
- **Rewrite pattern:** *"Use"*, *"buy"*, *"hold"*, with the function: *"You need [token] to pay network fees."*
- **Checked:** read on 24 or 25 December 2026; the interpretation through a law firm.

#### Rule 9 — The five kinds, named exactly
- **Binds:** Whoever claims a category for a token.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Authority: SEC and CFTC interpretation, 17 March 2026 · Read through: Paul, Weiss memo on the interpretation
- **Exact words:** “most crypto assets are not themselves securities” (Paul, Weiss memo on the interpretation, quoting the SEC)
- **Severity:** FLAG (“officially a digital commodity”, “declared not a security by the SEC”)
- **Check:** Digital commodities, collectibles, tools, stablecoins, digital securities. It is an interpretation, not a stamp for a token. A commodity in this paper is an economic word; it does not by itself put the token under the CFTC. A category does not protect a sale that comes with promises (rule 1).
- **Rewrite pattern:** *"We believe that [token] is a digital commodity in the sense of the SEC’s interpretation of 17 March 2026. The SEC has not reviewed it."*
- **Checked:** the interpretation was read through a law firm. Hold this rule at FLAG until you have opened it once.

### CATEGORY B — If securities are offered (rules 10, 11, 12, 13)

#### Rule 10 — No offer without registration or an exemption
- **Binds:** Issuers, sellers and those who solicit for them.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 77e(c)
- **Exact words:** “unless a registration statement has been filed as to such security” (15 U.S.C. § 77e(c))
- **Severity:** FAIL (tokenised shares, revenue shares or a sale with promises, open to US people, and no route named); FLAG (route named, no link)
- **Check:** Only when something on offer is a security or an investment contract. Which route: registration, Rule 506(b), Rule 506(c), Regulation A?
- **Rewrite pattern:** Name the route and link the paper: *"Offered under Rule 506(c) to verified accredited investors only."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 11 — Rule 506(b): no public advertising
- **Binds:** Issuers that use 506(b).
- **Basis:** Law
- **Citation:** Basis: law · Law: 17 CFR 230.502(c); 17 CFR 230.506(b)
- **Exact words:** “offer or sell the securities by any form of general solicitation or general advertising” (17 CFR 230.502(c))
- **Severity:** FAIL (public page, post, podcast or event that invites to a 506(b) round)
- **Check:** Is the page open to all? Then 506(b) does not fit. Up to 35 buyers who are not accredited may take part, and only if they understand the risk; a public call for “sophisticated investors” does not make it private.
- **Rewrite pattern:** Take the page down or put it behind a login for people the issuer already knows. Or move to 506(c).
- **Checked:** read on 24 or 25 December 2026.

#### Rule 12 — Rule 506(c): every buyer is accredited, and it is checked
- **Binds:** Issuers that use 506(c).
- **Basis:** Law
- **Citation:** Basis: law · Law: 17 CFR 230.506(c); 17 CFR 230.501(a)
- **Exact words:** “shall take reasonable steps to verify that purchasers of securities sold in any offering under paragraph (c) of this section are accredited investors” (17 CFR 230.506(c))
- **Severity:** FAIL (only a tick: “☐ I am accredited”); FLAG (checks are mentioned, not described)
- **Check:** The rule lists ways: tax forms, bank statements, a letter from a broker, adviser, lawyer or accountant. The list is not closed. For a person: income over $200,000 in each of the last two years, or $300,000 with a spouse, is one of the tests.
- **Rewrite pattern:** *"Before you can buy, we check your status with [service]. Have a letter or tax forms ready."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 13 — Testing the waters under Regulation A
- **Binds:** Issuers before and during a Regulation A offer.
- **Basis:** Law
- **Citation:** Basis: law · Law: 17 CFR 230.255(a) and (b)
- **Exact words:** “State that no money or other consideration is being solicited, and if sent in response, will not be accepted” (17 CFR 230.255(b))
- **Severity:** FAIL (waiting list that takes money or commitments before qualification; the three required statements are missing); FLAG (no link to the offering statement after it is filed)
- **Check:** Before the SEC has qualified the paper: no money, no binding promise, and the statements of Rule 255(b).
- **Rewrite pattern:** *"We are not asking for money, and will not accept it. No offer to buy can be accepted until the offering statement is qualified. A sign of interest binds you to nothing."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY C — True, whole and fair (rules 14, 15, 26, 16, 17)

#### Rule 14 — What is said is true
- **Binds:** Everybody who sells to people in the US.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 45(a)(1); 15 U.S.C. § 77q(a); 17 CFR 240.10b-5
- **Exact words:** “To make any untrue statement of a material fact” (17 CFR 240.10b-5)
- **Severity:** FAIL (a partnership, licence, audit, reserve or user number that is not so); FLAG (cannot be checked from the page)
- **Check:** Section 45 holds for every product. Section 77q and Rule 10b-5 hold where a security is sold or bought.
- **Rewrite pattern:** *"[Firm] uses [partner]’s payment service. This is a customer contract, not a partnership."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 15 — No half-truths
- **Binds:** Everybody who sells to people in the US; Rule 10b-5 where a security is sold or bought.
- **Basis:** Law
- **Citation:** Basis: law · Law: 17 CFR 240.10b-5(b); 15 U.S.C. § 77q(a) · Court: Macquarie v. Moab Partners, No. 22-1165 (2024)
- **Exact words:** “Pure omissions are not actionable under Rule 10b–5(b)” (Macquarie v. Moab Partners, No. 22-1165 (2024), syllabus)
- **Severity:** FAIL (a claim that a known fact makes misleading: “audited”, and the report had open findings); FLAG (an important risk is not mentioned)
- **Check:** The rule bans the claim that is true only as far as it goes. Silence alone is another matter, said the Supreme Court in 2024.
- **Rewrite pattern:** *"Audited by [name], [date]. Two of nine findings are open: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 26 — “Safe”, “like a bank”, “withdraw at any time”
- **Binds:** Every business that sells to consumers in the US.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 45(a)(1) · Cases: FTC release on Voyager, 12 October 2023; FTC release on Celsius, 13 July 2023
- **Exact words:** “unfair or deceptive acts or practices in or affecting commerce, are hereby declared unlawful” (15 U.S.C. § 45(a)(1))
- **Case:** FTC, 2023: Voyager (accounts “safe” and insured) and Celsius (“safer than banks”) were banned from handling people’s money; in the Celsius case with a judgment of $4.7 billion, suspended.
- **Severity:** FAIL (safer than a bank, no risk, always available); FLAG (“secure” with no word on what is meant)
- **Check:** This does not depend on whether the token is a security.
- **Rewrite pattern:** *"We are not a bank. If we fail, you may not get everything back. Withdrawals can be paused; see [terms]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 16 — Forecasts: the famous shield does not cover you
- **Binds:** Issuers that print forecasts.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 77z-2(a); 15 U.S.C. § 77z-2(b)
- **Exact words:** “shall apply only to a forward-looking statement made by” (15 U.S.C. § 77z-2(a))
- **Severity:** FLAG (a token project prints “forward-looking statements” and believes that this protects it; or a forecast with no reasons and no risks)
- **Check:** The safe harbour is for companies that already report to the SEC, and it leaves out some offers. Most token projects are not among them.
- **Rewrite pattern:** Give the reason and the doubt: *"We plan to open the network in June 2027. We need [x] first. It may come later or not at all."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 17 — Past returns: who is bound
- **Binds:** Registered funds, registered advisers, broker-dealers. For others: rules 14 and 15.
- **Basis:** Law
- **Citation:** Basis: law · Advisers: 17 CFR 275.206(4)-1(a) and (d) · Funds: 17 CFR 230.482 · Broker-dealers: FINRA Rule 2210(d)(1)(F)
- **Exact words:** “Include or exclude performance results, or present performance time periods, in a manner that is not fair and balanced” (17 CFR 275.206(4)-1(a))
- **Severity:** FAIL (an adviser shows gross returns without net ones; a chosen best period); FLAG (a token project shows a gain with no dates or losses)
- **Check:** Advisers: net beside gross, and one, five and ten years for portfolios that are not private funds. An exchange or a token project is not bound by these three rules, but a chosen period can be a half-truth.
- **Rewrite pattern:** *"1 January 2022 to 1 December 2026: [x] %. Largest fall in this time: [y] %. Source: [name]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY D — Paid voices, reviews and followers (rules 3, 28, 29)

#### Rule 3 — Paid to talk about a security: say so, and how much
- **Binds:** Whoever is paid by an issuer, underwriter or dealer to describe a security.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 77q(b)
- **Exact words:** “without fully disclosing the receipt, whether past or prospective, of such consideration and the amount thereof” (15 U.S.C. § 77q(b))
- **Severity:** FAIL (paid post about a security that hides the pay or the amount); FLAG (“#ad” only, on a token whose sale may be an investment contract)
- **Check:** The law asks for two things: that there is a payment, past or future, and how much. “Nature and source” are not its words. Payment in tokens counts. It holds for each post, on each platform. We could not open the SEC’s own case pages for this version.
- **Rewrite pattern:** *"Ad. [Issuer] paid me $20,000 and 5,000 [token] for this post."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 28 — Paid or connected: say so, for every product
- **Binds:** Advertisers and the people who endorse.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · FTC guides: 16 CFR 255.5(a); 16 CFR 255.0(b)
- **Exact words:** “such connection must be disclosed clearly and conspicuously” (16 CFR 255.5(a))
- **Severity:** FAIL (paid post, gift, commission link or employee’s praise with no word on it); FLAG (word at the end, or only the platform’s label)
- **Check:** Money, free coins, a chance to win, a family tie. The amount need not be told here, only the kind of tie. The guides show how the FTC reads the law.
- **Rewrite pattern:** First words: *"Ad"* or *"I get a commission if you sign up here"*.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 29 — Reviews and fans are real
- **Binds:** Every business that sells to consumers in the US.
- **Basis:** Law
- **Citation:** Basis: law · Rule: 16 CFR 465.2(a); 16 CFR 465.5(a); 16 CFR 465.8
- **Exact words:** “That the reviewer or testimonialist exists” (16 CFR 465.2(a))
- **Severity:** FAIL (invented customers, bought followers, praise from the own team without saying so); FLAG (first name and stock photo)
- **Check:** Quotes, stars, follower numbers, “as used by”. Reviews written by a machine for people who do not exist are fake reviews.
- **Rewrite pattern:** Take them out, or use real ones with consent and a link.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY E — Seals, insurance and regulators (rules 5, 27, 24)

#### Rule 5 — Not “SEC-approved”, not “CFTC-regulated”
- **Binds:** Everybody who sells to people in the US.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 77w · Read with: Paul, Weiss memo on the interpretation
- **Exact words:** “passed upon the merits of, or given approval to, such security” (15 U.S.C. § 77w)
- **Severity:** FAIL (“SEC-approved token”, “registered with the SEC, so safe”); FLAG (“SEC-compliant”, “CFTC-regulated coin”)
- **Check:** Even a filed registration is no approval, and saying so is unlawful. A money-services registration with FinCEN is not a licence to praise either.
- **Rewrite pattern:** *"[Entity] is registered with FinCEN as a money services business. No US agency has approved [token]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 27 — FDIC insurance
- **Binds:** Everybody.
- **Basis:** Law
- **Citation:** Basis: law · Rule: 12 CFR 328.102(b) · Cases: FTC release on Voyager, 12 October 2023
- **Exact words:** “No person may knowingly make false or misleading representations about deposit insurance” (12 CFR 328.102(b))
- **Case:** FTC, 12 October 2023: Voyager told customers that their accounts were insured by the FDIC.
- **Severity:** FAIL (“FDIC-insured” for coins, for the platform, or for a stablecoin); FLAG (dollars at a partner bank, without the limits)
- **Check:** The sign, the name, or a sentence that suggests it. Insurance covers deposits at an insured bank if that bank fails, not a crypto firm.
- **Rewrite pattern:** *"[Firm] is not a bank. Coins are not insured by the FDIC. Dollar balances are held at [bank]; [exact terms]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 24 — FINRA and SIPC
- **Binds:** Broker-dealers and firms beside them.
- **Basis:** FINRA rule
- **Citation:** Basis: rule of FINRA, for its members · FINRA: FINRA Rule 2210(d)(1); FINRA update on crypto communications, January 2024
- **Case:** FINRA, January 2024: of more than 500 crypto adverts and texts, about 70 % had possible breaches. Common: coins shown like cash, unclear who sells, wrong hints of SIPC cover.
- **Severity:** FAIL (coins presented as SIPC-protected, or as offered by the broker when a sister firm sells them); FLAG (a sister firm’s name only in small print)
- **Check:** The rule binds members of FINRA. An exchange that is not a member does not break it, but must not borrow the name.
- **Rewrite pattern:** *"Crypto is offered by [Crypto LLC], which is not a member of FINRA or SIPC. SIPC does not cover it."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY F — Stablecoins and activities (rules 25, 30, 31)

#### Rule 25 — A stablecoin is not legal tender and not insured
- **Binds:** Issuers, exchanges and wallets.
- **Basis:** Law
- **Citation:** Basis: law · Law: 12 U.S.C. § 5903(e)(2); 12 U.S.C. § 5903(e)(3); 12 U.S.C. § 5903(a)(9); 12 U.S.C. § 5901 note
- **Exact words:** “to market a product in the United States as a payment stablecoin unless the product is issued pursuant to this chapter” (12 U.S.C. § 5903(e)(3))
- **Severity:** FAIL from the day the act applies (“backed by the US government”, “insured”, “legal tender”, or “payment stablecoin” for a coin from an issuer without permission); until then FLAG
- **Check:** The act (GENIUS Act, 18 July 2025) takes effect on 18 January 2027 at the latest, or 120 days after final rules if that is earlier. We did not find out whether final rules came first: check the day.
- **Rewrite pattern:** *"[Token] is issued by [issuer], [permission]. It is not insured and not backed by the US government."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 30 — Interest on a stablecoin
- **Binds:** Issuers of payment stablecoins.
- **Basis:** Law
- **Citation:** Basis: law · Law: 12 U.S.C. § 5903(a)(11); 12 U.S.C. § 5901 note
- **Exact words:** “shall pay the holder of any payment stablecoin any form of interest or yield” (12 U.S.C. § 5903(a)(11))
- **Severity:** FAIL from the day the act applies (the issuer offers yield for holding); FLAG (an exchange or partner pays a “reward” for holding)
- **Check:** The ban names issuers. Whether it reaches rewards that others pay we did not look up. Ask counsel.
- **Rewrite pattern:** Take the yield out of the text about the coin.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 31 — Staking and airdrops
- **Binds:** Protocols, exchanges and wallets.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Authority: SEC and CFTC interpretation, 17 March 2026 · Read through: Paul, Weiss memo on the interpretation
- **Severity:** FLAG (“staking” for a product in which the firm lends or invests the coins; an airdrop that asks for money)
- **Check:** In the SEC’s view protocol staking as it describes it, and airdrops for no or nominal payment, are outside the securities laws. A product with the same name and another mechanism is not.
- **Rewrite pattern:** Say what happens to the coins: *"Your ETH stays yours and helps to run the network. The reward comes from the network and changes."*
- **Checked:** the interpretation was read through a law firm. Hold this rule at FLAG until you have opened it once.

### CATEGORY G — States and e-mail (rules 22, 32, 33)

#### Rule 22 — The states have a word too
- **Binds:** Issuers that rely on Rule 506, and others that sell in single states.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 77r; 17 CFR 230.503(a)
- **Exact words:** “no later than 15 calendar days after the first sale of securities in the offering” (17 CFR 230.503(a))
- **Severity:** FLAG (offer open to “all US residents” with no word on notices)
- **Check:** Form D goes to the SEC within 15 days of the first sale. Federal law stops the states from registering such offers, but leaves them notices, fees and the pursuit of fraud.
- **Rewrite pattern:** *"Not offered in [states] until notices are filed."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 32 — New York: the licence sentence
- **Binds:** Holders of the New York virtual currency licence.
- **Basis:** Law
- **Citation:** Basis: law · Regulation: 23 NYCRR 200.18(a); 23 NYCRR 200.18(d)
- **Exact words:** “Licensed to engage in Virtual Currency Business Activity by the New York State Department of Financial Services.” (23 NYCRR 200.18(a))
- **Severity:** FAIL (licence holder’s advert in New York without name and sentence); FLAG (no licence, and New York is not left out)
- **Check:** The sentence is prescribed. The adverts are kept for seven years.
- **Rewrite pattern:** *"[Licensee] is Licensed to engage in Virtual Currency Business Activity by the New York State Department of Financial Services."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 33 — Marketing e-mail
- **Binds:** Everybody who sends marketing by e-mail to people in the US.
- **Basis:** Law
- **Citation:** Basis: law · Law: 15 U.S.C. § 7704(a)(3); 15 U.S.C. § 7704(a)(5)
- **Exact words:** “a valid physical postal address of the sender” (15 U.S.C. § 7704(a)(5))
- **Severity:** FAIL (no way to stop it, or no postal address); FLAG (not clear that it is an advert)
- **Check:** US law does not ask for consent first; it asks for a working way out, a postal address and honesty about what it is. Mail to Europe follows other rules: use the GDPR pack.
- **Rewrite pattern:** Foot: *"Advertisement from [Firm], [postal address]. Stop these mails: [link]."*
- **Checked:** read on 24 or 25 December 2026.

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
=== SEC AUDIT — {asset_id} ===
Asset type: {type}
US reach: {confirmed / inferred / geo-fenced}
Issuer classification: {digital commodity / collectible / tool / stablecoin / digital security / unspecified}
Authorisation status: {S-1 / Reg D 506(b) / Reg D 506(c) / Reg A+ / none claimed}
Submitted: {timestamp UTC}

VERDICT: {N FAIL · M FLAG · K PASS} — {ALL CLEAR | ATTENTION | DO NOT SHIP}

[For each FAIL:]
  ❌ Rule {id} — {title}
    Citation: {citation}
    Triggered text: "{exact quote}"
    Issue: {one-sentence summary}
    Suggested rewrite: {concrete text}

[For each FLAG:]
  ⚠️ Rule {id} — {title}
    [same structure]

[Summary of PASSED rules — list IDs]
  ✓ Rules {X, Y, Z, ...} — passed.

OPERATOR'S READ:
{1-3 sentences from Jukka's perspective.}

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
  "review_url": "https://northpoint.fi/check/sec/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: US Retail Communications Self-Audit Pro v2.0.0 · 25 rules · MIT · northpoint.fi/skills/sec?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"US Retail Communications Self-Audit Pro","version":"2.0.0","rules":25,"license":"MIT","url":"https://northpoint.fi/skills/sec?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all rules and produces the analysis. Jukka stamps before delivery. Cases that need his eyes:

1. **Something on offer may be a security (rules 1, 10).** Counsel.
2. **Token launch, sale or airdrop pages.** Jukka stamps every one.
3. **Exemptions (rules 11 to 13).** These are decisions about the offer, not about copy.
4. **Stablecoins (rules 25, 30).** The act starts in January 2027; ask counsel for the day.
5. **False or half-true claims (rules 14, 15, 26).**
6. **The customer’s first three weeks.**

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output says so at the top. For the question whether a sale is a securities offer a US lawyer is needed.
- **Audit-history rows are evidence.** Each audit is logged with the version of this pack.
- **A rule changes only with a text in hand.** Open the text, note the place, add a row to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the list again every three months.

---

## Cross-skill workflow

An asset for several markets needs several packs: `mica-marketing-self-audit-pro` (EU), `fca-financial-promotions-pro` (UK), this pack (US) and `gdpr-marketing-self-audit-pro` (EU data). Show the verdicts side by side. Often the best answer is a version for each market.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
