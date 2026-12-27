---
name: fca-financial-promotions-pro
description: Full FCA UK financial-promotions self-audit for cryptoasset marketing. Invoke when your marketing reaches UK consumers — landing page, ad, email, banner, X post, KOL contract, video script, app store listing, press release. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the act, order, FCA rule or advertising code it rests on, or says that it was not checked.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.2.0
  authored: 2026-05-06
  published: 2026-09-03
  revised: 2026-12-28
  jurisdiction: United Kingdom
---

# FCA Financial Promotions Self-Audit Pro — 25 Rules

Apply this skill when an asset can reach people in the UK: a UK ad setting, pounds, UK influencers, UK app stores, or a sign-up that UK people can use.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit an asset plus metadata: asset type, which of the four lawful routes the firm uses (authorised, approved by an authorised firm, registered under the Money Laundering Regulations, other exemption, none), who speaks (firm, partner, influencer), and whether new clients can buy from it.

The model applies all 25 rules, classifies each as PASS / FLAG / FAIL, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the exact text or picture part, the citation, the suggested rewrite
3. **Stamped operator's read** (1–3 sentences from Jukka, if he is in the loop)
4. **Audit-history row** (JSON for Notion)

If the asset cannot reach the UK, say “rule does not apply” and name every way in which UK people could still see it.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who knows the UK rules on financial promotions.

- **The UK is its own regime.** Copy that fits MiCA does not fit here: the UK prescribes the warning word for word, bans bonuses, and makes new clients wait 24 hours.
- **First the route, then the words.** Without one of the four routes the promotion is an offence, however careful the text is. The four are in rule 1.
- **The regime changes on 25 October 2027.** The new UK rules for cryptoassets start then, and the route for registered firms (Article 73ZA) ends.

**What stands behind a rule.** Each rule carries its basis, and the finding must say it. In this pack: 11 law, 12 rule of the FCA, 1 advertising code, 1 not checked.

**Severity.** FAIL only where words that the text asks for are missing or contradicted. “Our reading”, “Good practice” and “Not checked” are FLAG at most. PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads one asset from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text. If the asset has no instance of the trigger, the rule passes (note “rule does not apply”).
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once whether a point is law, a reading or our advice.
- **Never cite a text that is not on the list** in `known-texts.csv`. If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **A rule marked “not checked” gives no finding.** Name it in the report as not checked. **A rule marked “hold” gives a FLAG at most** until you have opened the named text once: for this version we have not read it at the authority itself, and the finding says so. Where only a part of a rule is on hold, the rest is judged as its Severity line says.

---

## Which texts stand behind the rules

- **The act and the orders** (FSMA 2000, Financial Promotion Order 2005, DMCC Act 2024, PECR 2003, S.I. 2026/102): read at legislation.gov.uk on 24 and 25 December 2026.
- **The FCA’s Handbook** (COBS): we read the section on these promotions, COBS 4.12A, on the FCA’s own site on 26 December 2026. The page was last updated on 23 October 2025. Rules 6 and 13 rest on that read, and most of rules 5, 10, 11 and 27. Rules 7, 8, 17, 28 and 29, and the parts marked in rules 5, 9, 10, 11 and 27, do not: we know them through the FCA’s instrument FCA 2023/27, read on 4 November 2026, or through a named firm. **Open the Handbook for them once before a paid audit goes out.**
- **Law firms**: Gowling WLG, Stephenson Harwood, Ashurst, Burges Salmon, Addleshaw Goddard, Norton Rose Fulbright.
- **The advertising code and two rulings of the ASA** (Coinbase 2026, FanCraze 2023). This is self-regulation, not law.

What the FCA has really acted on since 2023, as far as we could read it: HTX (High Court, undertakings, October 2026, no admission); a review of crypto firms (August 2024); 120 requests to platforms to take down influencers’ posts (June 2026).

---

## The 25 rules

Rules 5, 13, 14, 17 and 25 are the public version (on `northpoint.fi/check/fca`). The numbers 4, 12, 15, 18, 19, 21, 22 belonged to rules of version 1; they are retired. The rules 26, 27, 28, 29, 30, 31, 32 are new in version 2.

### CATEGORY A — May you speak at all (rules 1, 2, 3, 26)

#### Rule 1 — One of the four lawful routes
- **Binds:** Everybody who promotes a qualifying cryptoasset in the course of business.
- **Basis:** Law
- **Citation:** Basis: law · Act: FSMA 2000, section 21(1), (2) and (2A); FSMA 2000, section 25(1) · Order: FPO 2005, Article 73ZA(1) and (3); FPO 2005, Article 48; FPO 2005, Article 50A · End of route 3: SI 2026/102, regulation 42(4); SI 2026/102, regulation 1(2) · Read with: Gowling WLG, 3 October 2023
- **Exact words:** “must not, in the course of business, communicate an invitation or inducement to” (FSMA 2000, section 21)
- **Case:** HTX: the FCA sued Huobi Global S.A. in the High Court on 21 October 2025. It ended with undertakings in an order of 27 October 2026, without an admission (The Paypers, 2 November 2026).
- **Severity:** FAIL (the asset is open to UK people and names no route, and the firm says it has none); FLAG (the route cannot be seen from outside)
- **Check:** Which of the four? (1) The firm is authorised. (2) An authorised firm with permission to approve has approved this promotion. (3) The firm is on the FCA’s money-laundering register and communicates its own promotion. (4) Another exemption applies. The exemptions for high net worth and self-certified sophisticated investors do not cover cryptoassets. Route 3 is set to end on 25 October 2027.
- **Rewrite pattern:** Write the route into the file of the asset. In the footer, true words only: *"[Firm] is registered with the Financial Conduct Authority under the Money Laundering Regulations 2017 (reference [number])."* With no route: keep the asset out of the UK (rule 3).
- **Checked:** read on 24 or 25 December 2026.

#### Rule 2 — The approver may approve
- **Binds:** Firms that rely on somebody else’s approval, and the approver.
- **Basis:** Law
- **Citation:** Basis: law · Act: FSMA 2000, section 21(2)(b) and (2A) · Order: FPO 2005, Article 73ZA(3)(c) · FCA rule, only our own read of 4 November 2026: COBS 4.10.3G(8)
- **Exact words:** “The content of a communication may be approved for the purposes of this section by an authorised person only if” (FSMA 2000, section 21)
- **Severity:** FAIL (a firm that is only registered “approves” somebody else’s promotion); FLAG (the approver is named but its permission is not in the file)
- **Check:** “Approved by [firm]”: is that firm authorised, and has it the permission to approve? Since 7 February 2024 an approval counts only with that permission or an exemption. An exchange on the money-laundering register is not an authorised person. How the approver’s name and the date must stand in the ad is an FCA rule that we have not read: ask the approver.
- **Rewrite pattern:** *"Approved by [authorised firm], FCA reference [number], on [date]."* Only with the approval in the file, for exactly this text.
- **Checked:** read on 24 or 25 December 2026, except the parts marked “only our own read of 4 November 2026”.

#### Rule 3 — From abroad: can it have an effect in the UK?
- **Binds:** Firms outside the UK.
- **Basis:** Law
- **Citation:** Basis: law · Act: FSMA 2000, section 21(3) · Order: FPO 2005, Article 12(1), (3) and (4) · Case: The Paypers, 2 November 2026
- **Exact words:** “applies only if the communication is capable of having an effect in the United Kingdom” (FSMA 2000, section 21)
- **Case:** HTX: the undertakings cover the website, the apps and the social media accounts of a firm outside the UK (The Paypers, 2 November 2026).
- **Severity:** FAIL (aimed at the UK: pounds, UK cities, a UK ad setting, a UK influencer, and no route); FLAG (UK people can open it and sign up)
- **Check:** The seat of the company does not matter. Article 12 says when a message counts as directed only at people outside the UK. For a firm abroad two things are enough: no link to it from anything aimed at the UK, and working systems that stop UK people from taking part. A line “not for UK residents” counts only as one sign.
- **Rewrite pattern:** Leave the UK out of the ad settings, block UK sign-ups, take pounds and UK examples out, and put it into influencer contracts. Then add: *"Not directed at persons in the United Kingdom, who cannot open an account."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 26 — Registered firm: own content, own sign-off
- **Binds:** Firms on the FCA’s money-laundering register, and their affiliates and partners.
- **Basis:** Law
- **Citation:** Basis: law · Order: FPO 2005, Article 73ZA(1)(b) · FCA rule, only our own read of 4 November 2026: COBS 4.1.7CR
- **Exact words:** “the registered person prepared the content of the communication” (FPO 2005, Article 73ZA)
- **Severity:** FAIL (an affiliate or influencer writes and runs an own ad for the firm in the UK); FLAG (no sign that the firm signed off the text)
- **Check:** Partner pages, “our creators make their own content”, affiliate kits. Somebody else may speak for a registered firm only if the firm prepared the content and it is not a live conversation. The firm needs written procedures for its promotions.
- **Rewrite pattern:** Give partners finished texts only. In the contract: *"Partner publishes only material prepared by [Firm] and does not change it."*
- **Checked:** read on 24 or 25 December 2026, except the parts marked “only our own read of 4 November 2026”.

### CATEGORY B — The prescribed warning (rules 5, 6, 9)

#### Rule 5 — The prescribed risk warning, word for word
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.11R(1)(d) · Short form, link and place on the screen: COBS 4.12A.11R(2) and (3); COBS 4.12A.36R; COBS 4.12A.38R
- **Exact words:** “Don’t invest unless you’re prepared to lose all the money you invest. This is a high-risk investment and you should not expect to be protected if something goes wrong.” (COBS 4.12A.11R(1)(d))
- **Severity:** FAIL (the warning is missing or reworded); FLAG (only the short form, and we cannot see that a character limit forced it)
- **Check:** Compare letter by letter. Wrong versions seen: “you are unlikely to be protected” (that text belongs to other investments), “capital at risk”, “only invest what you can afford to lose”. On a website, in an app or in another digital medium the words *Take 2 mins to learn more* follow, as a link to the risk summary (rule 9). What applies where a medium allows no link, we have not read: report a missing link there as a FLAG at most. The short form is *Don’t invest unless you’re prepared to lose all the money you invest.* It is only for a place where the character limit of a third-party marketing provider is too small for the full warning. Where the warning stands on the screen: rule 6.
- **Rewrite pattern:** *"Don’t invest unless you’re prepared to lose all the money you invest. This is a high-risk investment and you should not expect to be protected if something goes wrong. Take 2 mins to learn more."*
- **Checked:** read in the FCA’s Handbook on 26 December 2026, except the case of a medium that allows no link. Hold this part at FLAG until you have opened COBS 4.12A.11R(3) once.

#### Rule 6 — The warning is prominent on every screen
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.11R(1)(d); COBS 4.12A.36R; COBS 4.12A.38R · FCA guidance: COBS 4.12A.37G; COBS 4.12A.41G · Numbers: our advice
- **Severity:** FAIL (the warning stands only behind a link, or only on the website while the ad has none; on a website or in an app: not at the top of the screen, or gone after a scroll); FLAG (small or pale)
- **Check:** On a website or in an app the warning stays fixed and visible at the top of the screen, also when the reader scrolls, and on every linked page about the investment. No design may make it less visible. We know of no fixed number of pixels. Our tests: same letter size as the text around it, contrast of 4.5:1 or more, on screen for the whole of a short video. If the people it is meant for are unlikely to understand English well, the warning stands in their language as well as in English.
- **Rewrite pattern:** Put the warning in a bar at the top that stays while the page scrolls, dark on light, in the size of the body text.
- **Checked:** read in the FCA’s Handbook on 26 December 2026.

#### Rule 9 — The link opens the two-minute risk summary
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4 Annex 1R, section 8 · The link: COBS 4.12A.11R(3) · Text seen at: CoinJar UK risk summary · Read with: Gowling WLG, 3 October 2023
- **Exact words:** “You should not expect to be protected if something goes wrong” (CoinJar UK risk summary)
- **Severity:** FAIL (the link goes to the home page, the terms or nowhere); FLAG (own “key risks” in place of the prescribed text)
- **Check:** The summary has five headings: you could lose all the money you invest; you should not expect to be protected; you may not be able to sell when you want to; it can be complex; do not put all your eggs in one basket. Is each there? The link opens the summary in a pop-up box.
- **Rewrite pattern:** Let *Take 2 mins to learn more* open a pop-up box with the Annex text in full, chosen for your kind of firm.
- **Checked:** the link and the pop-up box: read in the FCA’s Handbook on 26 December 2026. The text of the summary: at the named firms, not in the FCA’s Handbook. Hold this part at FLAG until you have opened the Annex once.

### CATEGORY C — The way to the first purchase (rules 8, 7, 11, 27, 10)

#### Rule 8 — A new client waits 24 hours for the offer
- **Binds:** Firms that show a direct offer to first-time investors.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A, conditions for a direct offer · Read through: Gowling WLG, 3 October 2023; Stephenson Harwood, 28 August 2024; Ashurst, 12 August 2024
- **Case:** FCA review of August 2024: some firms gave no reason for the wait, or no clear choice between going on and leaving (Stephenson Harwood).
- **Severity:** FAIL (a new client can buy in the first visit); FLAG (there is a wait, but no reason, no end time or no equal choice at the end)
- **Check:** The clock starts when the client asks to see the offer, not with the warning and not with the deposit. After 24 hours the client must confirm that he or she wants to go on. A “direct offer” says how to respond or has a form for it. “Buy your first BTC now” at the end of sign-up does not fit.
- **Rewrite pattern:** *"You asked to see our offer on [date, time]. UK rules give you 24 hours to think about it. We will ask you again on [date, time]: go on, or leave."*
- **Checked:** at the named firms, not in the FCA’s Handbook. Hold this rule at FLAG until you have opened the Handbook once.

#### Rule 7 — The personal warning comes first, with the name
- **Binds:** Firms that show a direct offer to first-time investors.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.20R · Read through: Stephenson Harwood, 28 August 2024; Gowling WLG, 3 October 2023
- **Exact words:** “How would you feel if you lost the money you’re about to invest?” (Gowling WLG, 3 October 2023)
- **Case:** FCA review of August 2024: one firm showed it after the investor type and the test; that broke COBS 4.12A.20R (Stephenson Harwood).
- **Severity:** FAIL (no personal warning before the first direct offer, or it comes after the investor type and the test); FLAG (own words, no name, or a faint “leave” button)
- **Check:** Order: request, personal warning, investor type, test, offer. The warning carries the client’s name and a link to the risk summary.
- **Rewrite pattern:** A screen of its own: *"[Name], this is a high-risk investment. How would you feel if you lost the money you’re about to invest? Take 2 min to learn more."* Two buttons of equal weight: go on, leave.
- **Checked:** at the named firms, not in the FCA’s Handbook. Hold this rule at FLAG until you have opened the Handbook once.

#### Rule 11 — Investor type: three, and no self-made experts
- **Binds:** Firms that show a direct offer to retail clients.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.21R; COBS 4.12A.22R · Read through: Stephenson Harwood, 28 August 2024; Gowling WLG, 3 October 2023
- **Case:** FCA review of August 2024: one firm offered “self-certified sophisticated”, which does not exist for cryptoassets (Stephenson Harwood).
- **Severity:** FAIL (offer before the type; or a box “I am a sophisticated investor”; or the asset shows that a statement older than 12 months is still used); FLAG (own names for the types)
- **Check:** Restricted, high net worth, or certified sophisticated with a certificate from an authorised firm. The client completes and signs the statement for his or her type, within the 12 months before the offer, and the answers show that he or she meets it.
- **Rewrite pattern:** *"Before you can see our offer, tell us which applies to you: restricted investor, high net worth investor, or certified sophisticated investor (we will ask for your certificate)."*
- **Checked:** read in the FCA’s Handbook on 26 December 2026. Who may sign the certificate of a sophisticated investor: at the named firms only. Hold this part at FLAG.

#### Rule 27 — Nobody is steered through the statement
- **Binds:** Firms that show a direct offer to retail clients.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.26R · Read through: Stephenson Harwood, 28 August 2024 · Text of the statement, only our own read of 4 November 2026: COBS 4 Annex 5R
- **Case:** FCA review of August 2024: some firms told clients what to enter to go on (Stephenson Harwood).
- **Severity:** FAIL (hints such as “enter less than 10 % to continue”, or answers ticked in advance; or the client is asked for another statement after the signed one shows that he or she does not qualify); FLAG (the statement is reworded or cut over several screens)
- **Check:** Look at help texts, error messages and pre-filled fields around the investor statement. When the signed statement shows that the client does not qualify, the firm may not ask for another one.
- **Rewrite pattern:** Take the hint out. If the answer does not fit, say: *"From what you have told us, this offer is not for you."* Do not ask for another statement.
- **Checked:** read in the FCA’s Handbook on 26 December 2026, except the text of the statement (Annex 5R). Hold this part at FLAG until you have opened the Annex once.

#### Rule 10 — A test that can be failed
- **Binds:** The firm that will act on the order.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.28R; COBS 4.12A.30R; COBS 4.12A.31R; COBS 4.12A.32R; COBS 10 Annex 4G · Read through: Stephenson Harwood, 28 August 2024; Ashurst, 12 August 2024
- **Case:** FCA review of August 2024: most firms let clients buy tokens without a test that covered them (Stephenson Harwood).
- **Severity:** FAIL (no test before the first order, or “skip”; the asset shows help with the answers, the same questions again after a fail, wrong answers pointed out to the client, or a next test less than 24 hours after a second fail); FLAG (one obvious answer, “all of the above”, self-rated knowledge)
- **Check:** Every topic of COBS 10 Annex 4G in every version of the test, and the risks of the kind of token on offer. We know of no pass mark in the rules. A client who fails is not told which answers were wrong, and the next test has other questions. After a second fail, and after each one that follows, at least 24 hours pass before the next test.
- **Rewrite pattern:** *"Five questions about the risks of [kind of token]. You can fail. If you do, you will get other questions. After a second fail you wait at least 24 hours."*
- **Checked:** read in the FCA’s Handbook on 26 December 2026, except two points: the topics of COBS 10 Annex 4G, and that there is no pass mark. Hold this part at FLAG until you have opened both once.

### CATEGORY D — Offers and pressure (rules 13, 14)

#### Rule 13 — No bonus for investing
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.7R · The FCA’s examples: COBS 4.12A.8G; COBS 4.12A.9G · On what belongs to the token: Addleshaw Goddard, 2023
- **Severity:** FAIL (sign-up bonus, refer-a-friend, free coins, cashback, a gift that depends on a deposit or a trade, an extra free investment or a discount on one, a discount or rebate on fees that is linked to the volume of trades, in money or in number); FLAG (VIP level that does not say what earns it, airdrop with tasks, a reward for moving a holding from another platform)
- **Check:** A benefit in money or in kind that encourages a person to invest is banned, whoever pays it. The FCA’s own list of incentives names a discount or rebate on fees that is linked to the volume of trades (COBS 4.12A.8G(4)). It also names a bonus for investing or for bringing somebody, cashback, a free gift after an investment, and an additional free investment or a discount on one. That a number of trades counts as volume is our reading. Lower fees that all retail clients get, whatever they trade, are not an incentive, nor are information and research tools (COBS 4.12A.9G). One exception can cover crypto, since 2 April 2024 (COBS 4.12A.7R(4)): a reward only for moving an existing holding from one platform to another, not built in a way that encourages further investment. The other exception, for the promoter’s own product or service, does not cover crypto (paragraph 3). What belongs to the token itself, such as a vote in its project, would typically not count as an incentive (Addleshaw Goddard).
- **Rewrite pattern:** Take the bonus out for UK visitors, in the system and not only in the text. Lead with the product: *"Fees from [x] %. [n] coins. Support by phone."*
- **Checked:** read in the FCA’s Handbook on 26 December 2026.

#### Rule 14 — No false deadline, no false scarcity
- **Binds:** Every trader who markets to UK consumers.
- **Basis:** Law
- **Citation:** Basis: law · Act: DMCC Act 2024, section 225(4)(c); DMCC Act 2024, Schedule 20, paragraph 7
- **Exact words:** “Falsely stating that a product will only be available for a limited time” (DMCC Act 2024, Schedule 20)
- **Severity:** FAIL (the timer starts again on reload, or the “last places” are not true); FLAG (true, but the pressure is the message)
- **Check:** The law bans the false statement, not the true date. For a high-risk product we advise no countdown at all.
- **Rewrite pattern:** *"The sale closes on 15 June 2027, 17:00 UK time."* No clock, no “don’t miss out”.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY E — What is claimed (rules 17, 16, 25, 28, 29, 30, 31)

#### Rule 17 — No promise of a return
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4, fair, clear and not misleading · Read through: Addleshaw Goddard, 2023; Norton Rose Fulbright, 16 November 2026 · Act: DMCC Act 2024, section 226
- **Severity:** FAIL (“guaranteed”, “risk-free”, “will reach £100,000”); FLAG (“up to 12 %”, “target”, “expected” with no basis beside it)
- **Check:** Is there a number about the future? Who says so, on what basis, and what could go wrong? A yield that changes is shown with its date and with the warning of rule 5.
- **Rewrite pattern:** *"The rate was 4.1 % on 1 December 2026. It changes every day and can be zero. You can lose the coins you lend."*
- **Checked:** at the named firms, not in the FCA’s Handbook. Hold this rule at FLAG until you have opened the Handbook once.

#### Rule 16 — Past returns
- **Binds:** Authorised and registered firms.
- **Basis:** Not checked
- **Citation:** Not checked: the FCA’s own rule on past performance, which we have not opened · For adverts outside the FCA’s rules: CAP Code, rule 14.5
- **Severity:** FLAG only
- **Check:** Past returns, a chart, “if you had invested £1,000 in 2017”. The FCA has rules on this; until we have read them, say that they were not checked.
- **Rewrite pattern:** Our advice: show the whole period, losses included, with dates and source, and add *"Past performance is not a reliable guide to future results."*
- **Checked:** not checked. Report no finding on it; say that it was not checked.

#### Rule 25 — Not “approved” and not “regulated by the FCA”
- **Binds:** Every trader who markets to UK consumers.
- **Basis:** Law
- **Citation:** Basis: law · Act: DMCC Act 2024, Schedule 20, paragraph 4 · FCA guidance, only our own read of 4 November 2026: COBS 4.1.7DG
- **Exact words:** “has been approved, endorsed or authorised by a public or private body when” (DMCC Act 2024, Schedule 20)
- **Severity:** FAIL (“FCA approved”, “FCA-regulated exchange” for a firm that is only registered, an FCA logo as a seal); FLAG (“regulated” without saying for what)
- **Check:** Registered under the Money Laundering Regulations, authorised, and approved are three things. No cryptoasset is approved by the FCA.
- **Rewrite pattern:** *"Registered with the FCA under the Money Laundering Regulations 2017 for cryptoasset business. The FCA does not approve cryptoassets."*
- **Checked:** read on 24 or 25 December 2026, except the parts marked “only our own read of 4 November 2026”.

#### Rule 28 — No false comfort about protection
- **Binds:** Everybody who communicates or approves a cryptoasset promotion in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4 Annex 1R, section 8 · Text seen at: CoinJar UK risk summary
- **Exact words:** “doesn’t protect this type of investment because it’s not a ‘specified investment’ under the UK regulatory regime” (CoinJar UK risk summary)
- **Severity:** FAIL (“your money is protected”, an FSCS sign, “as safe as a bank”); FLAG (“secure”, “insured” with no word on what is covered)
- **Check:** The prescribed summary says that the compensation scheme does not cover this kind of investment. Does any other line say or suggest the opposite?
- **Rewrite pattern:** *"We keep [x] % of coins offline. This protects against theft from us. It does not protect you from a fall in price, and the FSCS does not cover it."*
- **Checked:** at the named firms, not in the FCA’s Handbook. Hold this rule at FLAG until you have opened the Handbook once.

#### Rule 29 — Claims about the token have a file behind them
- **Binds:** Firms that communicate or approve promotions for a token.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA guidance: FG23/3 · Read through: Stephenson Harwood, 28 August 2024; Ashurst, 12 August 2024
- **Case:** FCA review of August 2024: weak checks on tokens that claim to be stable, and results of the checks not shown to clients (Ashurst).
- **Severity:** FLAG (stable, backed, audited, “partner of”, high yield, with no source beside it); FAIL (the claim is contradicted by the project’s own papers)
- **Check:** For each claim: who checked it, when, and is the paper there? The issuer’s word alone is not enough. A fact that the firm found and that matters, such as a few holders owning most of the supply, belongs in the promotion.
- **Rewrite pattern:** *"The issuer says that reserves equal the tokens in issue; the last report we read is dated [date] ([link])."*
- **Checked:** at the named firms, not in the FCA’s Handbook. Hold this rule at FLAG until you have opened the Handbook once.

#### Rule 30 — Crypto is not the answer to money worries
- **Binds:** Every advertiser in the UK.
- **Basis:** Advertising code
- **Citation:** Basis: advertising code, not a law · Code: CAP Code, rule 1.3; CAP Code, rule 14.1 · Case: ASA ruling, Coinbase, 28 January 2026
- **Case:** ASA, 28 January 2026: a film and three posters of Coinbase were banned. With jokes about rent and prices they implied that crypto could help, and so made light of the risk. 35 complaints.
- **Severity:** FAIL (rent, bills, debt or wages beside a crypto brand, as a problem that crypto solves); FLAG (“easy”, “in minutes”, “even my mum does it” as the main message)
- **Check:** A joke does not help: the ASA said that humour made it worse. Look at the picture and the slogan together.
- **Rewrite pattern:** Take the hardship out. Say what the product does and what it costs.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 31 — Costs and limits stand in the ad
- **Binds:** Every trader who markets to UK consumers.
- **Basis:** Law
- **Citation:** Basis: law · Act: DMCC Act 2024, section 227 · Code: CAP Code, rule 3.3; CAP Code, rule 3.9 · Case: ASA ruling, FanCraze, 15 November 2023
- **Exact words:** “in such a way that the consumer is unlikely to see it” (DMCC Act 2024, section 227)
- **Case:** ASA, 15 November 2023: a cricket club’s post for FanCraze did not say that it was an ad, that a wallet was needed or that each trade cost a fee.
- **Severity:** FAIL (“free” or “zero fees” while a fee is charged); FLAG (a fee, a wallet or a waiting time that the ad does not mention)
- **Check:** What would a buyer be annoyed to learn afterwards? Fees, network costs, minimums, wallets, withdrawal limits.
- **Rewrite pattern:** *"No trading fee. A spread of about [x] % and network fees apply."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY F — Ads, influencers and direct contact (rules 20, 32, 23)

#### Rule 20 — An ad can be seen to be an ad
- **Binds:** Advertisers, influencers, publishers and affiliates.
- **Basis:** Law
- **Citation:** Basis: law · Act: DMCC Act 2024, Schedule 20, paragraph 12 · Code: CAP Code, rule 2.1; CAP Code, rule 2.4 · Case: ASA ruling, FanCraze, 15 November 2023
- **Case:** ASA, 15 November 2023: a paid post on a cricket club’s account had no label such as #ad.
- **Severity:** FAIL (paid or commission-earning post, article or review without a label); FLAG (label at the end, after “more”, or only “thanks to”)
- **Check:** Paid posts, gifts, commission links, “top 10 exchanges”. The label comes first and in plain words.
- **Rewrite pattern:** Start with *"Ad"*. For links: *"Ad. We earn a commission if you open an account through this link."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 32 — The influencer needs a lawful route too
- **Binds:** Influencers, and the firms that pay them.
- **Basis:** Law
- **Citation:** Basis: law · Act: FSMA 2000, section 21(1) and (13) · Order: FPO 2005, Article 73ZA(1)(b) · FCA guidance: FG24/1 · Read through: Norton Rose Fulbright, 16 November 2026
- **Exact words:** ““ Communicate ” includes causing a communication to be made” (FSMA 2000, section 21)
- **Case:** In June 2026 the FCA sent platforms 120 requests to take down posts of influencers. Its actions against them rose from 1 in 2023 to 74 in 2025 (Norton Rose Fulbright).
- **Severity:** FAIL (a paid UK post with no route, or without the warning of rule 5); FLAG (route claimed, content not prepared by the firm)
- **Check:** The firm that pays “causes” the post. The influencer commits an offence of his or her own. The post itself carries the whole warning.
- **Rewrite pattern:** The firm writes the post, the influencer publishes it unchanged, with *"Ad"* first and the warning of rule 5 in the post.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 23 — Direct messages and calls
- **Binds:** Everybody who writes to or calls people in the UK.
- **Basis:** Law
- **Citation:** Basis: law · Regulations: PECR 2003, regulation 22(2) and (3); PECR 2003, regulation 23 · Order: FPO 2005, Article 8; FPO 2005, Article 73ZA(1)(b)
- **Exact words:** “unless the recipient of the electronic mail has previously notified the sender that he consents” (PECR 2003, regulation 22)
- **Severity:** FAIL (cold e-mail, text or private message to people in the UK who did not agree); FLAG (agreement from a partner’s form)
- **Check:** E-mail, SMS and private messages to individuals need consent. The exception is the firm’s own customers, for its own similar products, with a way out each time. A live chat or a call by a partner is a “real time” communication: route 3 does not cover it when somebody else makes it for the firm.
- **Rewrite pattern:** Write only to people who ticked *"☐ Send me [Firm]’s offers by e-mail"* or who are customers. Each message: who sends it, and *"Unsubscribe"*.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY G — Scope (rules 24)

#### Rule 24 — Is the token inside the rules?
- **Binds:** Everybody who decides which copy needs these rules.
- **Basis:** Law
- **Citation:** Basis: law · Order: FPO 2005, Schedule 1, paragraph 26F · Read with: Gowling WLG, 3 October 2023 · Case: ASA ruling, FanCraze, 15 November 2023
- **Exact words:** “a “qualifying cryptoasset” is any cryptoasset which is— (a) fungible; and (b) transferable” (FPO 2005, Schedule 1, paragraph 26F)
- **Case:** The ASA judged an advert for NFTs under its own code (FanCraze, 15 November 2023).
- **Severity:** FLAG (the asset claims to be outside: “utility token”, “not an investment”, NFT)
- **Check:** Fungible and transferable: inside. “Utility” is no way out, except for tokens that can only be redeemed with their issuer for a narrow use. Electronic money is outside. A token counts as transferable if the ad says so. NFTs are outside the FCA’s rules and inside the advertising code: rules 14, 20, 25, 30 and 31 still apply.
- **Rewrite pattern:** Do not argue in the ad. Decide it once with counsel, note the reason, and treat the token as inside until then.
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
=== FCA AUDIT — {asset_id} ===
Asset type: {type}
UK reach: {confirmed / inferred / geo-fenced}
Authorisation status: {authorised / approved / exempt / none}
First-time-investor flow: {yes / no / N/A}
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
  "review_url": "https://northpoint.fi/check/fca/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: FCA Financial Promotions Self-Audit Pro v2.2.0 · 25 rules · MIT · northpoint.fi/skills/fca?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"FCA Financial Promotions Self-Audit Pro","version":"2.2.0","rules":25,"license":"MIT","url":"https://northpoint.fi/skills/fca?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all rules and produces the analysis. Jukka stamps before delivery. Cases that need his eyes:

1. **No route can be seen (rule 1).** Criminal law; Jukka and counsel.
2. **A direct offer to new clients (rules 7 to 11, 27).** This is product design, not copy.
3. **Rule 16.** Not checked: no finding until the Handbook has been read.
4. **A token said to be outside the rules (rule 24).**
5. **A firm outside the UK without a route (rule 3).**
6. **The customer’s first three weeks.**

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output says so at the top. For the question of rule 1 a UK lawyer is needed; a breach of section 21 is an offence with up to two years in prison.
- **Audit-history rows are evidence.** Each audit is logged with the version of this pack.
- **A rule changes only with a text in hand.** Open the text, note the place, add a row to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the list again every three months.

---

## Cross-skill workflow

An asset for the EU and the UK needs both packs. Run `mica-marketing-self-audit-pro`, this pack and `gdpr-marketing-self-audit-pro`, and show the three verdicts side by side. The warnings differ: keep a UK version of the asset with the prescribed words.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
