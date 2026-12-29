---
name: tge-launch-readiness-pro
description: Full token-launch (TGE) marketing audit for the EU, UK, US, UAE and Singapore in one pass. Invoke when you submit launch marketing (landing page, airdrop or points page, staking copy, announcement thread, launch deck, KOL brief, press release) before a token generation event or a listing. Returns verdict + per-rule analysis for each market + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges who has shipped exchange and L1 launches; every rule names the law, the authority or the court it rests on, or says that it is our own reading.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.3.0
  authored: 2026-06-03
  published: 2026-09-03
  revised: 2026-12-30
  jurisdiction: Multi-jurisdiction (EU, UK, US, SG, UAE)
---

# TGE Launch Readiness Audit Pro — 28 Rules

This is the engine behind the free check at `northpoint.fi/check/tge`. The public version checks 5 rules. This skill checks all 28, for five markets at once.

A launch has one day and many readers. This pack answers one question before the announcement: what in these texts must change, and for which country?

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit launch marketing (text, URL, or deck excerpt) plus optional metadata: asset type, target markets (EU, UK, US, Singapore, UAE, or “global”), launch date, what the token follows (nothing, a currency, other values), who offers it, whether a white paper is published, and the terms of earlier rounds.

The model applies all 28 rules in order, classifies each as PASS / FLAG / FAIL for each market, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the exact text, the markets, the citation, the suggested rewrite
3. **What to fix first** — the one finding that stops the launch
4. **Stamped read** (if Jukka is in the loop) — 1–3 sentences of judgment beyond the rule engine
5. **Audit-history row** — JSON object suitable for writing to the customer's Notion Audit History database

If no markets are named, read it for all five and say so. `ALL CLEAR` means that these 28 rules found nothing in this text. It does not mean that the launch may go ahead.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who has shipped exchange and L1 launches.

**First ask four questions.**

| Question | Why | Rules |
|---|---|---|
| What does the token follow? | a currency or other values: another part of the law | 8 first |
| Is a white paper public, and since when? | in the EU and the UAE nothing goes out before it | 1, 22, 29, 30, 31 |
| Is a listing announced anywhere? | in the EU this ends every exemption, and the rules on market abuse begin | 1, 27, 32 |
| Which countries can take part in practice? | not which ones the footer names | 24, 26, 36 |

- **One status for each market.** The same line can fail in the UK and pass in the US. Do not apply one country's rule to another.
- **A rule fails only in the markets that its Severity line names.**
- **Points and teasers count.** Do not wave them through because no token exists yet; say what each market says about them.
- **For a full audit of one market use its own pack:** `mica-marketing-self-audit-pro` (EU), `fca-financial-promotions-pro` (UK), `sec-retail-communications-pro` (US), `vara-marketing-self-audit-pro` (UAE), `mas-marketing-self-audit-pro` (Singapore). This pack holds only what a launch adds or breaks most easily. Where the two say something different, the market's own pack is right.

**What stands behind a rule.** Each rule carries its basis, and the finding must say it. In this pack: 21 law in at least one market, 4 reading of a named authority or court, 1 rule of the FCA, 1 rule of a platform, 1 our reading. The label before each text in the Citation line says for which market it stands. “Read through” means that we know the text only from a law firm.

**Severity.** FAIL only where words that a text asks for are missing or contradicted. “Our reading” is FLAG at most, with one exception that the rule names (false or bought numbers, rule 21). PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads texts from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text. If the asset has no instance of the trigger, the rule passes (note “rule does not apply”).
- **Rewrites are concrete.** Give the text to use, not advice about it.
- **Copy the Citation line as it stands**, or the part for the market of the finding.
- **Never cite a text that is not on the list** in `known-texts.csv`. If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **A part marked “hold” gives a FLAG at most** until you have opened the named text once: for this version we could not open it at the authority itself, and the finding says so.
- **You are not counsel.** What the token is in law, whether a sale needs a prospectus and who needs a licence are questions for a lawyer in each country. Say which rule raised the question.

---

## Which texts stand behind the rules

- **EU:** MiCA, Regulation (EU) 2023/1114, Articles 4 to 10, 12 to 14, 16, 29, 40, 48, 50, 53, 59, 61, 66, 86 to 88 and 91, read in the rulebook of the European Banking Authority (text of 9 January 2024). The Dutch report of April 2026 and the Finnish review of May 2026. Two fines of the Austrian authority. Directive 2005/29/EC on unfair practices. **There are no ESMA guidelines on crypto marketing that we could find;** version 1 named “ESMA marketing-comms guidance”.
- **UK:** the act, the Financial Promotion Order, the consumer act of 2024. COBS 4.12A.7R, 11R(1)(d), 21R and 28R were read in the FCA’s Handbook on 26 December 2026. The other rules of the FCA named here were not; they are marked “hold”.
- **US:** statutes, SEC and FTC rules and three Supreme Court cases, read at Cornell Law School. The interpretation of the SEC and the CFTC of 17 March 2026: through a law firm, marked “hold”.
- **UAE:** VARA's Marketing Regulations 2024, its guidance and its Issuance Rulebook. **There are no “Marketing Regulations 2023” and no approval step for a campaign;** version 1 named both.
- **Singapore:** guidelines PS-G02 and notice PSN08, read by us at MAS in August 2026. The measures of November 2023 and the draft on stablecoins: through law firms, marked “hold”.
- **Platforms:** Google, TikTok and Apple, read on 24 or 25 December 2026.

**Not here:** prospectus law, tax, sanctions lists, gambling law, the rules of other countries, and the questions of the full packs that do not change with a launch.

---

## The 28 rules

Rules 1–5 are the public version (on `northpoint.fi/check/tge`). The numbers 7, 11, 12, 16, 18, 20, 25, 28 belonged to rules of version 1; they are retired. The rules 29 to 36 are new in version 2.

### CATEGORY A — Before the first word goes out (rules 1, 29, 30, 31, 24, 26)

#### Rule 1 — The white paper is public before the first advert
- **Markets:** EU, UAE; US if the sale is an investment contract
- **Binds:** Whoever offers the token or asks for its listing in the EU; issuers in Dubai; in the US whoever sells securities.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 7(2); MiCA Article 4(1); MiCA Article 5(1); MiCA Article 8(5) · EU, exemptions: MiCA Article 4(2); MiCA Article 4(3); MiCA Article 4(4) · UAE: VARA Issuance Rulebook, III.B.4; VARA Issuance Rulebook, III.C.1 · US: 15 U.S.C. § 77e(c)
- **Exact words:** “no marketing communications shall be disseminated prior to the publication of the crypto-asset white paper” (MiCA Article 7(2))
- **Case:** Austria, 14 August 2026: a licensed crypto firm was fined EUR 70,000. One of the points: marketing went out before the white paper (FMA notice, 14 August 2026). The order is final. Since 1 October 2026 the FMA reviews, at the firm’s request, whether it was allowed to publish the notice.
- **Severity:** FAIL (EU: a sale or a listing is advertised, and there is no published white paper and no exemption is named; UAE: an issuer in Dubai advertises before the paper is out); FLAG (a waiting list, a countdown or “coming soon” without a paper; the paper exists, and the page does not link it; US: a sale with promises (rule 5) and no word on registration or an exemption)
- **Check:** Compare the date of each advert with the day on which the paper went public. Exempt from the paper in the EU: fewer than 150 persons in each country, not more than EUR 1,000,000 in 12 months, or qualified investors only. The title does not apply at all to tokens that are given away free, made as a reward for running the network, or used for a service that exists. **All of this falls away as soon as the offeror, or somebody who acts for him, lets it be known that a listing is planned.** The authority gets the paper at least 20 working days before it is published. MiCA does not say that a teaser counts as marketing; that is our reading. Test soundings with a few investors are allowed. In Dubai a separate risk statement stands beside the paper. In Britain and Singapore other papers may be needed for securities: ask counsel.
- **Rewrite pattern:** *"White paper of [date]: [link]."* in the block with the offer. Not public yet: hold the campaign, and keep the proof of the day.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 29 — The sentence of Article 7(1)(e), word for word
- **Markets:** EU
- **Binds:** Whoever offers the token, asks for its listing or lists it, and everybody who advertises for them. Not for stablecoins.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 7(1)(e); MiCA Article 4(1)(e); MiCA Article 4(3); MiCA Article 4(4)
- **Exact words:** “the marketing communications contain the following clear and prominent statement” (MiCA Article 7(1)(e))
- **Case:** The Austrian fine of 14 August 2026 (rule 1): this sentence was missing too.
- **Severity:** FAIL (missing, shortened or reworded in a page, post, mail, deck or video for the EU)
- **Check:** In every piece, and easy to see: *“This crypto-asset marketing communication has not been reviewed or approved by any competent authority in any Member State of the European Union. The offeror of the crypto-asset is solely responsible for the content of this crypto-asset marketing communication.”* If the advert comes from the person who asks for the listing, write “person seeking admission to trading” in place of “offeror”; a platform writes “operator of the trading platform”. Small offers that need no paper need the sentence all the same. Version 1 of this pack forgot this rule.
- **Rewrite pattern:** Copy the sentence. In a thread it stands in the first post, in a video on the screen.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 30 — White paper, website, telephone and email in every advert
- **Markets:** EU
- **Binds:** Whoever offers the token, asks for its listing or lists it.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 7(1)(d) · EU, stablecoins: MiCA Article 29(1)(d); MiCA Article 53(1)(d)
- **Exact words:** “as well as a telephone number and an email address to contact that person” (MiCA Article 7(1)(d))
- **Case:** The Austrian fine of 14 August 2026 (rule 1): telephone number and email address were missing.
- **Severity:** FAIL (one of the four is missing); FLAG (the offer needs no paper: then look for the three contact details; our reading)
- **Check:** Four things: a clear line that a white paper has been published, the address of the website, a telephone number, an email address. A contact form or a chat group is not one of them.
- **Rewrite pattern:** *"The white paper for [token] is published at [website]. Contact: [telephone], [email]."*
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 31 — Paper, adverts and result stay on your own website
- **Markets:** EU
- **Binds:** Whoever offers the token or asks for its listing.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 9(1); MiCA Article 9(2); MiCA Article 10(1); MiCA Article 10(2)
- **Exact words:** “shall remain available on the website of the offerors or persons seeking admission trading for as long as the crypto-assets are held by the public” (MiCA Article 9(1))
- **Severity:** FLAG (we did not find them there: ask); FAIL only when the client confirms that they are not published
- **Check:** Three things. The paper and the adverts stand on the offeror’s own website before the start, and stay. After an offer with an end date the result is published within 20 working days. For an offer without an end date the number of coins in circulation is published at least every month. A deleted launch page breaks the first.
- **Rewrite pattern:** One page “White paper, adverts, result” with every version and its date.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 24 — In each market somebody is allowed to speak
- **Markets:** UK, UAE, EU, Singapore
- **Binds:** Whoever offers, sells or advertises the token.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UK: FSMA 2000, section 21(1), (2) and (2A); FPO 2005, Article 73ZA(1) and (3) · EU: MiCA Article 4(1)(a); MiCA Article 5(1); MiCA Article 59(1) · UAE: VARA Issuance Rulebook, I.E.1; VARA Marketing Regulations 2024, I.B.2; VARA Marketing Regulations 2024, I.B.3 · Singapore: MAS Guidelines PS-G02, 2.1
- **Exact words:** “must not, in the course of business, communicate an invitation or inducement to” (FSMA 2000, section 21)
- **Severity:** FAIL (UK: people there can take part, and the page or the firm says that nobody authorised, registered or approved stands behind it; EU: “the community” or a DAO offers, and no company is named); FLAG (the speaker cannot be seen from outside; UAE: an issuer in Dubai names no licensed distributor; Singapore: a firm that sells token services promotes the launch to the public outside its own channels)
- **Check:** One line for each country: who speaks, and why may he? **UK:** a token promotion needs one of four routes: an authorised firm, an approval by one with that permission, a firm on the FCA’s money-laundering register for its own text, or another exemption. Most projects abroad have none. **EU:** the offeror must be a company or another legal person; a firm that sells for it needs the MiCA licence. **UAE:** a coin may be advertised by anybody who follows the rules, a service only by a firm licensed by VARA; a token issued in Dubai is placed through a licensed distributor. **Singapore:** the guidelines speak to firms that offer token services; whether an issuer abroad needs a licence is a question for counsel.
- **Rewrite pattern:** Name the company: *"[Token] is offered by [company], [address]."* No lawful speaker for a country: leave it out in practice (rule 26).
- **Checked:** All texts named here were read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 26 — “Not for …” is true in practice
- **Markets:** UK, UAE, Singapore, US, EU
- **Binds:** Everybody who writes that a launch is closed to a country.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UK: FPO 2005, Article 12(1), (3) and (4); FSMA 2000, section 21(3) · UAE: VARA Marketing Regulations 2024, I.B.5 · UAE, VARA explains: VARA guidance on the Marketing Regulations, item 2 · EU, for services: MiCA Article 61(1)
- **Exact words:** “applies only if the communication is capable of having an effect in the United Kingdom” (FSMA 2000, section 21)
- **Severity:** FAIL (UK or UAE: the text says “not for …”, and the campaign is aimed there: ad settings, currency, local influencers, language); FLAG (only a sentence or a box to tick, no block that works; an offer “to the world” with no list of countries)
- **Check:** A sentence in the footer is one sign, no more. Version 1 of this pack asked for a visible box; what counts is what happens. For a firm abroad UK law asks for two things: nothing aimed at the UK leads to the page, and working systems stop UK people from taking part. VARA looks at places chosen in the ad settings, prices in dirham, local faces and groups; a campaign for the Gulf counts as aimed at the UAE. For the US, Singapore and token offers in the EU this is our reading: test the sign-up and the payment with an address there.
- **Rewrite pattern:** Block sign-up and payment for the country, take it out of the ad settings and of every influencer contract, keep pictures of the settings. Then write: *"Not offered in [countries]. People there cannot take part."*
- **Checked:** All texts named here were read between 24 and 25 December 2026.

### CATEGORY B — What is on offer (rules 6, 8, 32, 33)

#### Rule 6 — Airdrops and points: is it really free, and who asked for it?
- **Markets:** EU, UAE, US, UK, Singapore
- **Binds:** Whoever gives tokens away or promises them.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 4(3); MiCA Article 4(4); MiCA Article 7(1) · UAE: VARA Marketing Regulations 2024, I.C.3.d; VARA Marketing Regulations 2024, I.A.2 · US, authority: SEC and CFTC interpretation, 17 March 2026 · US, read through: Paul, Weiss memo on the interpretation · UK: COBS 4.12A.7R · UK, confirmed by: Gowling WLG, 3 October 2023 · Singapore, read through: MAS consumer measures, 23 November 2023 · Apple: App Review Guidelines 3.1.5(v)
- **Exact words:** “shall not be considered to be offered for free where purchasers are required to provide, or to undertake to provide, personal data to the offeror” (MiCA Article 4(3))
- **Severity:** FAIL (EU: “free” or “no white paper needed”, and people must give a name, an email or a fee; UAE: tokens go to wallets that did not ask; UK: a reward for a deposit or a trade, rule 3); FLAG (EU: tasks such as posts, referrals or deposits are the price, our reading; points that “turn into” a token with no paper; UK: a reward for other tasks; Singapore: a reward for a deposit, a trade or a sign-up)
- **Check:** Ask what people give for the token. In the EU a gift is no gift when personal data, a fee or another benefit goes back to the giver, and never when a listing is announced: then rules 1, 29 and 30 apply. Whether a wallet address is personal data depends on the case. In the UAE an airdrop is marketing and needs a yes first; the warning (rule 4) belongs on the page. In the US the SEC sees no investment of money in an airdrop for no or nominal payment; one that asks for money is another matter. App stores do not allow coins for downloads, posts or invitations.
- **Rewrite pattern:** *"Claim [token] here if you want it. You give us nothing for it: no name, no email, no task. It may be worth nothing."* If you ask for more, treat it as an offer.
- **Checked:** UK, COBS 4.12A.7R: read in the FCA’s Handbook on 26 December 2026. Hold this part at FLAG: US (the interpretation of 17 March 2026 was read through a law firm: open it once before you write FAIL); Singapore (the MAS text was read through others: open it once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 8 — Tokens with a stable value, and coins that hide their trail
- **Markets:** EU, UAE, US, Singapore
- **Binds:** Whoever launches, lists or advertises such a token.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 48(1); MiCA Article 16(1); MiCA Article 50(1); MiCA Article 50(2); MiCA Article 40(1); MiCA Article 40(2); MiCA Article 53(2); MiCA Article 29(2) · UAE: VARA Issuance Rulebook, annex 1, III.E.1; VARA Issuance Rulebook, annex 2, III.F.1; VARA Marketing Regulations 2024, I.B.4 · US: 12 U.S.C. § 5903(e)(3); 12 U.S.C. § 5903(a)(11); 12 U.S.C. § 5901 note · Singapore, read through: MAS consultation on stablecoins, 1 September 2026
- **Exact words:** “No Entity may, in the Marketing of any Virtual Asset in the Emirate, use the term ‘stablecoin’” (VARA Issuance Rulebook, annex 2, III.F.1)
- **Severity:** FAIL (EU: a token that follows a currency or other values is offered, and its issuer has no licence in the EU; interest for holding it; UAE: anybody but the licensed issuer says that it keeps its value; a coin made to hide its trail is advertised at all); FLAG (US until the act applies, then FAIL: “payment stablecoin” or a yield from the issuer; an exchange in Dubai that only uses the word “stablecoin” as a name for a group; Singapore: “MAS-regulated stablecoin”)
- **Check:** First ask what the token follows. In the EU a token on one currency is e-money, and only a bank or an e-money institution may issue it; its advert must state the right to get the money back at any time and at par. In Dubai the word itself is kept for licensed issuers. In the US the act applies on 18 January 2027 at the latest. For the full tests use the packs for the EU (rules 27 to 29, 49, 50), Dubai (27 to 29) and the US (25, 30).
- **Rewrite pattern:** Name the facts, not the promise: *"[Token] refers to the US dollar and is issued by [issuer], licensed by [authority]."* No licence: take the EU and the UAE out of the launch.
- **Checked:** Hold this part at FLAG: Singapore (the MAS text was read through others: open it once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 32 — Earlier rounds, team coins and special terms are shown
- **Markets:** EU, US
- **Binds:** Whoever offers the token; people who praise it and hold it.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 14(2); MiCA Article 14(1), point (c); MiCA Article 91(3), point (c); MiCA Article 86(1) · US: 15 U.S.C. § 77q(b); 17 CFR 240.10b-5(b)
- **Exact words:** “unless any preferential treatment of specific holders and the reasons for that preferential treatment are disclosed in the crypto-asset white paper” (MiCA Article 14(2))
- **Severity:** FAIL (EU: “same price for everybody”, “fair launch”, while earlier buyers, partners or influencers had better terms and neither the paper nor the advert says so); FLAG (a chart of who gets what without the prices of earlier rounds, the lock-up or the date of release; the team praises the coin and does not say that it holds it)
- **Check:** The law says: treat all holders equally, or say in the paper and in the adverts who is treated better and why. Look for private rounds at a discount, tokens for influencers and advisers, early unlocks, “community allocation”. Once a listing is asked for, whoever voices an opinion on a coin he holds, and profits from the effect, must show his interest at the same time.
- **Rewrite pattern:** *"Team and investors hold 38 % of the supply. The private round paid EUR 0.02, with a lock-up until 1 March 2028. The public price is EUR 0.05."*
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 33 — “All sales final” is not so: 14 days to change your mind
- **Markets:** EU
- **Binds:** Offerors, and firms that place the token for them, when they sell to private persons.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 13(1); MiCA Article 13(2); MiCA Article 13(4); MiCA Article 13(5); MiCA Article 14(3)
- **Exact words:** “shall have a period of 14 calendar days within which to withdraw from their agreement to purchase crypto-assets” (MiCA Article 13(1))
- **Severity:** FAIL (EU: “all sales final”, “no refunds” in a sale by the offeror to private persons before the token is traded); FLAG (nothing on the right in the terms or on the page)
- **Check:** The buyer needs no reason and pays no fee, and gets the money back within 14 days. Two limits: the right does not exist if the token was already traded before the purchase, and it ends with the subscription period of an offer that has an end date. If the offer is called off, the money goes back within 25 days. The paper must explain the right; the page must not say the opposite.
- **Rewrite pattern:** *"You can withdraw within 14 days of your purchase, without a reason and without cost, but not after the sale has ended. Write to [email]."*
- **Checked:** All texts named here were read between 24 and 25 December 2026.

### CATEGORY C — What is promised (rules 2, 9, 10, 5, 21, 23, 35, 27)

#### Rule 2 — No promise of a return or of safety
- **Markets:** EU, UK, US, UAE, Singapore
- **Binds:** Everybody who advertises the token.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.2.e · US: 15 U.S.C. § 45(a)(1); 15 U.S.C. § 77q(a); SEC v. Edwards, 540 U.S. 389 (2004) · EU: MiCA Article 7(1)(b); MiCA Article 66(2) · EU, authorities: AFM report, April 2026, page 7; FIN-FSA review, May 2026, pages 12–15 · Singapore: MAS Guidelines PS-G02, 2.2 · UK: COBS 4, fair, clear and not misleading · UK, read through: Addleshaw Goddard, 2023
- **Exact words:** “not state or imply that investments are safe, low risk or that returns are guaranteed” (VARA Marketing Regulations 2024, I.C.2.e)
- **Severity:** FAIL (“guaranteed”, “risk-free”, “you cannot lose”, “principal protected”, a fixed yield as a sure thing); FLAG (“safe”, “steady”, “passive income” with no word on risk)
- **Check:** Read what the word is about. “Guaranteed allocation” is no promise of a return: it is a place in the sale. Flag it only if it is not true for everybody who meets the condition. “Audited code” is a fact about code, not about money.
- **Rewrite pattern:** *"Rewards change and can stop. No return is guaranteed. You can lose everything you pay."*
- **Checked:** Hold this part at FLAG: UK (we have not read COBS 4, the general duty, in the FCA’s Handbook: open the rule once before you write FAIL). Everything else named here was read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 9 — No price goal, no forecast of value
- **Markets:** EU, UAE, US, UK
- **Binds:** Everybody who advertises the token.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU: MiCA Article 6(4); MiCA Article 7(1)(c) · EU, authority: FIN-FSA review, May 2026, page 13 · UAE: VARA Marketing Regulations 2024, I.C.2.d; VARA Marketing Regulations 2024, I.C.2.e · UAE, VARA explains: VARA guidance on the Marketing Regulations, part II.A.1; VARA guidance on the Marketing Regulations, part II.G.2 · US: SEC v. W.J. Howey Co., 328 U.S. 293 (1946); 15 U.S.C. § 77z-2(a) · UK: COBS 4, fair, clear and not misleading
- **Exact words:** “The crypto-asset white paper shall not contain any assertions as regards the future value of the crypto-asset” (MiCA Article 6(4))
- **Severity:** FAIL (stated as certain: “will reach $1”, “10x after listing”, “will moon”); FLAG (“target”, “potential”, “expected listing at”, a comparison with the value of a known coin)
- **Check:** In the EU the white paper itself may say nothing about the future value, except that it may be lost in part or in full. So an advert with a price goal cannot be in line with it (our reading). A text called “forward-looking statements” protects no token project in the US: that shield is for companies that already report to the SEC.
- **Rewrite pattern:** Take it out. Say what will be built and what could stop it: *"We plan to open the network in June 2027. It may come later or not at all."*
- **Checked:** Hold this part at FLAG: UK (we have not read COBS 4, the general duty, in the FCA’s Handbook: open the rule once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 10 — Staking and yield: where it comes from and what can go wrong
- **Markets:** EU, UAE, US, Singapore
- **Binds:** Whoever advertises a reward for holding, locking or lending.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU: MiCA Article 7(1)(b); MiCA Article 66(2) · EU, stablecoins: MiCA Article 50(2) · EU, authorities: AFM report, April 2026, pages 8 and 13; ESMA Q&A 2607 · UAE: VARA Marketing Regulations 2024, I.C.2.e; VARA VA Management and Investment Services Rulebook, II.G.1 · US, authority: SEC and CFTC interpretation, 17 March 2026 · US, read through: Paul, Weiss memo on the interpretation · Singapore, read through: MAS decision, 3 July 2023; Bird & Bird on token services, November 2023
- **Exact words:** “unless the payments actually made to clients by the VASP directly originate from such ‘staking’ rewards” (VARA VA Management and Investment Services Rulebook, II.G.1)
- **Severity:** FAIL (a rate as a sure thing: rule 2; interest on a stablecoin in the EU: rule 8); FLAG (a rate with no word on the source, the fee, the lock-up and the risk; “staking” for a product in which the firm lends or invests the coins; Singapore: yield for private clients)
- **Check:** Four questions: Who pays the reward: the network, new tokens, or later buyers? What does the firm keep? How long are the coins locked? What happens when the price falls? A reward paid in newly made tokens thins out everybody’s share; say so (our advice).
- **Rewrite pattern:** *"The rate was 6 % on 1 December 2026. It is paid in new [token] and changes every day. Coins are locked for 21 days and can lose their value."*
- **Checked:** Hold this part at FLAG: US (the interpretation of 17 March 2026 was read through a law firm: open it once before you write FAIL); Singapore (the MAS text was read through others: open it once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 5 — The team’s work will raise the price
- **Markets:** US
- **Binds:** Whoever sells the token or speaks for the project.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · US, court: SEC v. W.J. Howey Co., 328 U.S. 293 (1946); United Housing Foundation v. Forman, 421 U.S. 837 (1975) · US, authority: SEC and CFTC interpretation, 17 March 2026 · US, read through: Paul, Weiss memo on the interpretation
- **Exact words:** “invests his money in a common enterprise and is led to expect profits solely from the efforts of the promoter or a third party” (SEC v. W.J. Howey Co., 328 U.S. 293 (1946))
- **Severity:** FAIL (a clear promise of work by the team, tied to a rising price: “our listings, burns and buybacks will drive value for holders”); FLAG (“early holders benefit”, “the next 100x”, “invest in”, “investors”, “appreciation”)
- **Check:** One rule in place of three. In the view of the SEC the token is seldom a security; the sale of it can be an investment contract when it comes with such promises. Some courts go further. The words “invest” and “utility” do not decide it: what buyers were led to expect does. Is the token shown by its use or by its price?
- **Rewrite pattern:** Say what exists today: *"You need [token] to pay fees on the network. It gives no right to income."* Keep the plan of work away from any word on the price.
- **Checked:** Hold this part at FLAG: US (the interpretation of 17 March 2026 was read through a law firm: open it once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 21 — Numbers, “first” and “fastest” have a date and a source
- **Markets:** EU, UAE, US, UK
- **Binds:** Everybody who advertises the token.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · EU: MiCA Article 7(1)(b); Directive 2005/29/EC, Article 6(1) · EU, authority: AFM report, April 2026, page 7 · UAE, VARA explains: VARA guidance on the Marketing Regulations, item 3 · US: 15 U.S.C. § 45(a)(1); 16 CFR 465.8 · UK: CAP Code, rule 3.7
- **Severity:** FLAG; FAIL if the number is false or bought (users, followers, volume)
- **Check:** Transactions a second, money in the protocol, wallets, waiting lists, “the first”, “the only”. A test network is not the live one. Wallets are not people. No text sets the form; that the date and the source stand beside it is our reading of “clear”.
- **Rewrite pattern:** *"4,000 transactions a second in our own test on 3 November 2026 ([report])."* Or take it out.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 23 — What earlier buyers gained says nothing about you
- **Markets:** UAE, EU, US
- **Binds:** Everybody who advertises the token.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.2.g · UAE, VARA explains: VARA guidance on the Marketing Regulations, part II.A.4 · EU: MiCA Article 7(1)(b); MiCA Article 66(2) · EU, authority: FIN-FSA review, May 2026, page 14 · US: 17 CFR 240.10b-5(b)
- **Exact words:** “not state or imply that past performance of investments guarantees, or is indicative of future results” (VARA Marketing Regulations 2024, I.C.2.g)
- **Severity:** FAIL (UAE: “seed round up 40x” as a sign of what comes; EU: a licensed firm shows past gains and no sentence beside them); FLAG (EU: the project itself does so, our reading; only the good rounds are shown)
- **Check:** Gains of the seed round, of the team’s last token, of “similar launches”. A gain on paper before the token trades is no gain. For the UK we have not read the rule on past returns: say that it was not checked.
- **Rewrite pattern:** Take it out. If it stays: *"Past returns do not allow reliable conclusions about future returns."* in the same block.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 35 — No authority has approved the token
- **Markets:** EU, UK, US, UAE, Singapore
- **Binds:** Everybody.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 8(3); MiCA Article 7(1)(e); Directive 2005/29/EC, Annex I, point 4 · UK: DMCC Act 2024, Schedule 20, paragraph 4 · US: 15 U.S.C. § 77w · UAE: VARA Issuance Rulebook, I.E.5; VARA Marketing Regulations 2024, I.C.2.d · Singapore: MAS Notice PSN08, paragraph 18
- **Exact words:** “No Virtual Asset issued under Category 2 shall be deemed in any way to have been approved by VARA” (VARA Issuance Rulebook, I.E.5)
- **Severity:** FAIL (“MiCA-approved token”, “SEC-cleared”, “registered with [authority], so safe”, a logo of an authority as a seal); FLAG (“MiCA-ready”, “fully regulated token”)
- **Check:** An authority in the EU gets the white paper; it does not approve it, and it may not demand approval of an advert either (it may ask for a copy). A paper in ESMA’s register is a paper on file. A licence is for a firm and a service.
- **Rewrite pattern:** *"The white paper was notified to [authority] on [date]. No authority has approved it."*
- **Checked:** All texts named here were read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 27 — Listings, partners and audits only when they are signed and public
- **Markets:** EU, US, UAE
- **Binds:** The project, its founders and everybody who posts for it.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU, inside information: MiCA Article 88(1); MiCA Article 87(1); MiCA Article 86(1) · EU, false signals: MiCA Article 91(2), point (c); Directive 2005/29/EC, Article 6(1) · EU, exemptions: MiCA Article 4(4) · US: 15 U.S.C. § 45(a)(1); 17 CFR 240.10b-5 · UAE: VARA Marketing Regulations 2024, I.C.2.d
- **Exact words:** “shall not combine the disclosure of inside information to the public with the marketing of their activities” (MiCA Article 88(1))
- **Severity:** FAIL (a listing, partner, investor or audit is named and it is not so); FLAG (“soon on tier-1 exchanges”, “big partner to be announced”; news that will move the price wrapped into an advert; “audited” with open findings that are not named)
- **Check:** Once a listing in the EU is asked for, the rules on market abuse apply. News that is likely to move the price goes out as soon as possible, complete, in a notice of its own, and stays on the website for five years; the law names narrow grounds to wait. It may not be mixed with advertising. Hints and rumours are the worst way to tell it. And in the EU a word about a planned listing ends the exemptions of rule 1. Version 1 called this good practice; for these tokens it is law.
- **Rewrite pattern:** First the notice: *"[Exchange] will list [token] on [date]."* with a link to the exchange’s own word. The campaign later, and it says nothing new.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

### CATEGORY D — Buy, hurry, get a bonus (rules 36, 3, 13)

#### Rule 36 — Dubai: no word that tells people to buy
- **Markets:** UAE
- **Binds:** Everyone who markets the token in or to the UAE.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.3.a · UAE, VARA explains: VARA guidance on the Marketing Regulations, part II.G.1; VARA guidance on the Marketing Regulations, part II.G.3
- **Exact words:** “not include a call to buy, or other messaging seeking, instructing or directing the purchase and/or sale of the Virtual Asset” (VARA Marketing Regulations 2024, I.C.3.a)
- **Severity:** FAIL (“buy $TOKEN”, “join the sale”, “get in early”, “grab your allocation” in an asset that is aimed at the UAE)
- **Check:** The button of nearly every launch page fails here. The rule is about the coin, not about a service: “open an account” with a licensed firm is another matter (our reading). It holds for a founder in a podcast as well. We found no such rule in the other markets.
- **Rewrite pattern:** A page for the UAE that informs: what the token does, supply, risks, white paper. No button that sells. Or leave the UAE out for real (rule 26).
- **Checked:** All texts named here were read between 24 and 25 December 2026.

#### Rule 3 — Bonus, referral reward, better price for the quick
- **Markets:** UK, UAE, EU, Singapore, US
- **Binds:** Whoever pays the reward, and whoever advertises it.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.2.l · UK: COBS 4.12A.7R · UK, confirmed by: Gowling WLG, 3 October 2023; Burges Salmon, 17 July 2023 · EU: MiCA Article 7(1)(b); Directive 2005/29/EC, Annex I, points 7 and 20 · EU, authority: AFM report, April 2026, page 7 · Singapore, read through: MAS consumer measures, 23 November 2023 · US: 16 CFR 255.5(a) · Apple: App Review Guidelines 3.1.5(v)
- **Exact words:** “must receive a compliance confirmation from VARA, and comply with all conditions or restrictions notified by VARA” (VARA Marketing Regulations 2024, I.C.2.l)
- **Severity:** FAIL (UK: a bonus, a referral reward, cashback, a gift for investing, an extra free investment or a discount on one, a discount or rebate on fees that is linked to the volume of trades; UAE: the bonus is louder than the warning or open for a very short time; EU: “free” although people must pay, or a deadline that is not real); FLAG (UAE: any reward, ask for VARA’s confirmation; EU: the conditions do not stand beside the offer; Singapore: a reward for private clients; US: a referral link that does not say that the poster earns)
- **Check:** Early-bird price, bonus tokens, “refer to earn”, points for deposits, prizes for trading, “connect your wallet and claim $100”, “add £20 and we double it”. The buyer’s own money back after a cancelled purchase is no reward. This is a rule on rewards; pressure of time is rule 13. A lower price in an earlier round is also special treatment that must be shown (rule 32). The FCA’s own list of incentives, and the one exception that can cover crypto, are in the UK pack, rule 13.
- **Rewrite pattern:** UK and Singapore: take the reward out, in the system that pays it and not only in the text. EU: *"10 % more tokens for purchases until 31 March 2027, 17:00 UTC. Price without bonus: EUR 0.05."*
- **Checked:** UK, COBS 4.12A.7R: read in the FCA’s Handbook on 26 December 2026. Hold this part at FLAG: Singapore (the MAS text was read through others: open it once before you write FAIL). Everything else named here was read between 24 and 25 December 2026.

#### Rule 13 — No haste, no false scarcity
- **Markets:** UAE, EU, UK, US
- **Binds:** Everybody who advertises the token.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.2.h · UAE, VARA explains: VARA guidance on the Marketing Regulations, part II.A.5 · EU: Directive 2005/29/EC, Annex I, point 7 · UK: DMCC Act 2024, Schedule 20, paragraph 7; DMCC Act 2024, section 225(4)(c) · US: 15 U.S.C. § 45(a)(1)
- **Exact words:** “not state or imply any urgency, or create a fear of missing out” (VARA Marketing Regulations 2024, I.C.2.h)
- **Severity:** FAIL (UAE: any push to act now; EU, UK and US: a deadline or “only 500 places” that is not true, or a timer that starts again); FLAG (EU, UK and US: true, but it is the main message)
- **Check:** Outside the UAE the law bans the false deadline, not the true one. Load the page twice. “Whitelist closing”, “last chance”, “before the snapshot”, a counter of places. The real dates of a sale are facts and belong on the page.
- **Rewrite pattern:** *"The sale runs from 3 to 31 March 2027, 17:00 UTC."* No running clock, no “don’t miss it”.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

### CATEGORY E — The risk warning (rules 4, 14, 15)

#### Rule 4 — The warning each market asks for
- **Markets:** UAE, UK, EU, Singapore, US
- **Binds:** Everybody who advertises the token; in Singapore licensed and exempt firms.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UAE: VARA Marketing Regulations 2024, I.C.3.b; VARA Marketing Regulations 2024, I.C.3.c · UK: COBS 4.12A.11R(1)(d) · UK, words confirmed by: Burges Salmon, 17 July 2023; CoinJar UK risk summary · EU: MiCA Article 66(3); MiCA Article 7(1)(b) · EU, authorities: AFM report, April 2026, page 8; FIN-FSA review, May 2026, page 8 · Singapore: MAS Notice PSN08, annex A1 · US: 17 CFR 240.10b-5(b)
- **Exact words:** “can lose all the money or other value they invest, and does not benefit from any form of financial protection” (VARA Marketing Regulations 2024, I.C.3.c)
- **Severity:** FAIL (UAE: one of the two messages is missing; UK: other words than the prescribed ones; EU: a licensed firm names a benefit and no loss; Singapore: a licensed firm without the text of the notice); FLAG (EU: the project itself gives no warning, our reading of “not misleading”; US: a serious risk is known and not told)
- **Check:** There is no warning that fits all. **UAE:** may lose its value in full or in part, extremely volatile, you can lose all, no financial protection. **UK:** the prescribed text, letter by letter. **EU:** no fixed words for the risk; it must say that money can be lost. The sentence of rule 29 is not a risk warning. **Singapore:** annex A1 of the notice. **US:** no fixed words. “Not financial advice”, “DYOR” and “capital at risk” do for none of them.
- **Rewrite pattern:** UK: *"Don’t invest unless you’re prepared to lose all the money you invest. This is a high-risk investment and you should not expect to be protected if something goes wrong. Take 2 mins to learn more."* UAE: *"Virtual assets may lose their value in full or in part and are extremely volatile. You can lose all the money you invest, and no financial protection covers you."* EU: *"[Token] can lose all its value. You can lose all the money you pay."*
- **Checked:** UK, COBS 4.12A.11R(1)(d): read in the FCA’s Handbook on 26 December 2026, except the case of a medium that allows no link. Hold this part at FLAG until you have opened COBS 4.12A.11R(3) once. Everything else named here was read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 14 — The warning stands in the post itself, beside the claim
- **Markets:** EU, UAE, UK, Singapore
- **Binds:** Everybody who posts for the launch.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU: MiCA Article 66(2); MiCA Article 7(1)(b) · EU, authorities: AFM report, April 2026, pages 8–9; FIN-FSA review, May 2026, pages 8 and 17 · UAE: VARA Marketing Regulations 2024, I.C.3.b; VARA Marketing Regulations 2024, I.C.2.c · UAE, VARA explains: VARA guidance on the Marketing Regulations, item 7 · UK: COBS 4.12A.11R(1)(d) · UK, confirmed by: Gowling WLG, 3 October 2023 · Singapore: MAS Notice PSN08, conditions for the statement
- **Exact words:** “include a prominent disclaimer that Virtual Assets may lose their value in full or in part, and are subject to extreme volatility” (VARA Marketing Regulations 2024, I.C.3.b)
- **Severity:** FAIL (UAE: small print says the opposite of the headline, or the warning cannot be read); FLAG (the landing page warns, but the thread, the pinned message, the video or the deck does not; only in the footer; small or pale)
- **Check:** Go through every place where the claim stands: website, X thread, Telegram and Discord pin, video, deck, influencer posts, app store. The Dutch and the Finnish authority want the risk with every benefit, in every channel. No market sets a size in points or pixels.
- **Rewrite pattern:** One line for posts: *"Risk: you can lose all your money. White paper: [link]."* For the EU with the sentence of rule 29, for the UK with the prescribed text.
- **Checked:** UK, COBS 4.12A.11R(1)(d): read in the FCA’s Handbook on 26 December 2026, except the case of a medium that allows no link. Hold this part at FLAG until you have opened COBS 4.12A.11R(3) once. Everything else named here was read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 15 — UK: the way to the first purchase
- **Markets:** UK
- **Binds:** Firms that let private persons in the UK buy.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · UK: COBS 4.12A, conditions for a direct offer; COBS 4.12A.20R; COBS 4.12A.21R; COBS 4.12A.28R · UK, read through: Gowling WLG, 3 October 2023; Stephenson Harwood, 28 August 2024
- **Exact words:** “How would you feel if you lost the money you’re about to invest?” (Gowling WLG, 3 October 2023)
- **Severity:** FAIL (somebody from the UK can buy at the first visit); FLAG (a wait, but no personal warning, no question on the kind of investor or no test)
- **Check:** Order: the client asks, the personal warning comes with the name, then the kind of investor, then a test that can be failed, and 24 hours between the request and the offer. A sale that is open for one day does not fit into that.
- **Rewrite pattern:** Build the path, or leave the UK out for real (rule 26). The UK pack has each step (rules 7, 8, 10, 11, 27).
- **Checked:** COBS 4.12A.21R and COBS 4.12A.28R: read in the FCA’s Handbook on 26 December 2026. Hold this part at FLAG: the personal warning (COBS 4.12A.20R) and the 24 hours between the request and the offer. We have not read these two there: open the rule once before you write FAIL. Everything else named here was read between 24 and 25 December 2026.

### CATEGORY F — Who speaks for the launch (rules 17, 19, 34)

#### Rule 17 — Paid voices say so, and in Singapore a label does not help
- **Markets:** EU, UK, US, UAE, Singapore
- **Binds:** Projects, exchanges, influencers, group owners, “ambassadors”.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 7(1)(a); Directive 2005/29/EC, Annex I, point 11 · EU, authority: FIN-FSA review, May 2026, pages 8 and 15 · UK: DMCC Act 2024, Schedule 20, paragraph 12 · US: 15 U.S.C. § 77q(b) · US, authority: 16 CFR 255.5(a) · UAE: VARA Marketing Regulations 2024, I.C.2.k · Singapore: MAS Guidelines PS-G02, 2.3
- **Exact words:** “without fully disclosing the receipt, whether past or prospective, of such consideration and the amount thereof” (15 U.S.C. § 77q(b))
- **Severity:** FAIL (a post for money, tokens, an allocation or a referral share and no word on it; Singapore: a firm that offers token services pays anybody to promote it to the public); FLAG (US: “#ad” without the amount, when the sale may be an investment contract; the label at the end or behind “more”)
- **Check:** Tokens, a place in a private round and a share of referrals are payment. In the US, for a security, two things must be told: that there is a payment and how much. The label stands first, in every single post.
- **Rewrite pattern:** *"Ad. [Project] gave me 5,000 [token], worth about $2,000, for this post. You can lose all your money."*
- **Checked:** All texts named here were read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 19 — The influencer gets a finished text, not a briefing
- **Markets:** UK, UAE, EU, Singapore
- **Binds:** Projects and the people they pay.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · UK: FSMA 2000, section 21(1) and (13); FPO 2005, Article 73ZA(1)(b) · UAE: VARA Marketing Regulations 2024, I.C.5.b; VARA Marketing Regulations 2024, I.C.4 · EU, authority recommends: FIN-FSA review, May 2026, pages 8, 11 and 12 · Singapore: MAS Guidelines PS-G02, 2.3
- **Exact words:** “must obtain approval from the instructing Entity prior to carrying out any Marketing on their behalf” (VARA Marketing Regulations 2024, I.C.5.b)
- **Severity:** FAIL (UK: “make your own content” for people there without a lawful route); FLAG (UAE: no approval of each piece, no archive for eight years: ask; EU: a contract without the points below)
- **Check:** The contract or annex holds: the label, the warning of each market, the sentence of rule 29, words that are not allowed (rules 2, 9, 13, 36), countries left out, approval before the post, correction at once, a copy kept. In the UK a registered firm may let others publish only what the firm itself prepared. The firm that pays answers for the post.
- **Rewrite pattern:** Send the finished post for each market. In the contract: *"Partner publishes only the approved text and does not change it."*
- **Checked:** All texts named here were read between 24 and 25 December 2026. The MAS guidelines and the notice: read by us at MAS on 14 August 2026, not opened again.

#### Rule 34 — The ad platforms do not take a token sale
- **Markets:** Google, TikTok, Apple
- **Binds:** Whoever plans the media money.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: Google Ads policy 14009787; TikTok policy on financial services, September 2026; App Review Guidelines 3.1.5
- **Severity:** FAIL (ads for a presale, a public sale or a launch on a decentralised exchange are planned on Google; an app that runs a token sale from a firm that is not a bank, a securities firm or the like); FLAG (other platforms: read the policy of the day)
- **Check:** Google names presales and public offerings of coins as not allowed, wherever the advertiser sits. TikTok lists coin offerings or token sales as not allowed in the lists of several countries. Meta asks for its written permission for crypto products; X, LinkedIn and Reddit were not open to us. An advert that is stopped on launch day costs more than a plan without it.
- **Rewrite pattern:** Plan the launch on your own channels. After the launch, a licensed exchange can advertise its service where the platform allows it.
- **Checked:** All texts named here were read between 24 and 25 December 2026.

### CATEGORY G — One story everywhere (rules 22)

#### Rule 22 — The page, the deck, the post and the paper say the same
- **Markets:** EU, UAE, US
- **Binds:** Whoever offers the token, asks for its listing or lists it.
- **Basis:** Law
- **Citation:** Basis: law, a binding rule in the first market named; the label before each text says what it is in its market · EU: MiCA Article 7(1)(c); MiCA Article 12(1) · EU, stablecoins: MiCA Article 29(1)(c); MiCA Article 53(1)(c) · UAE: VARA Marketing Regulations 2024, I.C.2.d; VARA Issuance Rulebook, III.B.5 · US: 17 CFR 240.10b-5(b)
- **Exact words:** “the information in the marketing communications is consistent with the information in the crypto-asset white paper” (MiCA Article 7(1)(c))
- **Case:** Austria, 23 November 2026: a firm was fined EUR 50,000 because one advert did not match the white paper (FMA notice, 23 November 2026). The order is final.
- **Severity:** FAIL (EU: an advert contradicts the paper on supply, release dates, rights, use of the money or risks); FLAG (a claim that the paper does not have; two of your own places give two numbers; a plan stated as a certainty)
- **Check:** Put the paper beside the page, the deck, the airdrop terms, the thread and the influencer text. Compare: total supply, the part on sale, release dates, rewards, countries, risks. A paper with five risks and a page that says “safe” contradict each other. If something changed, the paper is changed and notified first, then the adverts.
- **Rewrite pattern:** One sheet with the ten facts of the launch, taken from the paper. Every text uses it. *"100 million of 1 billion tokens are on sale."*
- **Checked:** All texts named here were read between 24 and 25 December 2026.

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
=== TGE AUDIT — {asset_id} ===
Asset type: {type}
Markets read for: {EU, UK, US, UAE, Singapore}
What the token follows: {nothing / one currency / other values / unspecified}
White paper: {link and date / none named / exemption claimed: which}
Submitted: {timestamp UTC}

VERDICT: {N FAIL · M FLAG · K PASS} — {ALL CLEAR | ATTENTION | DO NOT SHIP}

[For each FAIL:]
  ❌ Rule {id} — {title}
    Markets: {the markets in which it fails, one status each}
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
  "review_url": "https://northpoint.fi/check/tge/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: TGE Launch Readiness Audit Pro v2.3.0 · 28 rules · MIT · northpoint.fi/skills/tge?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"TGE Launch Readiness Audit Pro","version":"2.3.0","rules":28,"license":"MIT","url":"https://northpoint.fi/skills/tge?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to ask Jukka or counsel

1. **What is the token? (rules 8, 5)** If it follows a currency or other values, or gives a share of income: counsel, before anything else.
2. **No white paper and a listing in sight (rules 1, 27).** Stop the campaign first, then talk.
3. **The UK (rules 4, 15, 24, 26).** Without a lawful route the promotion is an offence. Leave the UK out in practice or see a UK lawyer.
4. **Special terms for a few (rule 32).** The paper must say it. Changing the paper takes time.
5. **Influencers in Singapore and the UK (rules 17, 19).**

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output says so at the top. We are not lawyers, and no lawyer has read this pack.
- **Read the list of texts again every three months**, and before each launch: rules on tokens change fast. Dates to watch: 18 January 2027 (the US act on stablecoins applies at the latest), 25 October 2027 (the UK route for registered firms ends).
- **A rule changes only with a text in hand.** Open the text, note the place, add a row to `known-texts.csv`.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
