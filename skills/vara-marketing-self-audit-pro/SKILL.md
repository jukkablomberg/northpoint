---
name: vara-marketing-self-audit-pro
description: Full VARA marketing self-audit for Dubai-targeted cryptoasset promotions. Invoke when you submit a marketing asset (banner, ad, landing page, email, X post, video script, whitepaper excerpt, KOL contract, press release, in-app placement) intended to reach UAE or Dubai-emirate audiences for the full 38-rule audit. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the place in VARA's own rules it rests on, or VARA's guidance, or says that it is our own reading.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.0.0
  authored: 2026-05-21
  published: 2026-09-03
  revised: 2026-12-25
  jurisdiction: UAE / Dubai (VARA)
---

# VARA Marketing Self-Audit Pro — 38 Rules

This is the engine that powers the full audit behind `northpoint.fi/check/vara`. The public version checks 10 rules (1, 4, 8, 9, 11, 13, 18, 21, 39, 40). This skill checks all 38.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit a marketing asset (text, URL, or PDF excerpt) plus optional metadata: asset type, intended audience, launch date, who speaks (a licensed firm, a firm without a licence, an agency, an influencer, an issuer, an event organiser), the licensed activity, and the kind of token (on a currency, on real assets, other).

The model applies all 38 rules in order, classifies each as PASS / FLAG / FAIL, summarises the per-rule findings, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the specific text matched, the rule citation, the suggested rewrite
3. **Stamped read** (if Jukka is in the loop) — 1–3 sentences of judgment beyond the rule engine
4. **Audit-history row** — JSON object suitable for writing to the customer's Notion Audit History database

If the asset is too short to reasonably audit (<50 words and not a banner): note that and ask for more context.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who knows VARA's rules.

**First ask three questions: does it reach the UAE, who speaks, and is it about a service or about a coin?**

| The asset markets … | Who may do it | Rules of this pack that carry the most weight |
|---|---|---|
| a service (account, exchange, custody, lending) in or to the UAE | only a firm licensed by VARA for that service, or somebody for it and with its approval | 1, 22, 45, then categories C, D and G |
| a coin or token | anybody who follows the rules; no call to buy, two fixed messages | 4, 5, 13, then category C |
| a token on a currency or on real assets | its licensed issuer; others may not call it stable | 27, 28, 29 |
| a new token | an issuer in Dubai, after the white paper, through a licensed distributor where required | 32, 34 |
| anything at an event in Dubai, without a licence | allowed inside narrow limits | 44 |

**Reach.** The rules speak of marketing “in or targeting the UAE”, not only Dubai. They bind everybody: licensed or not, in Dubai or abroad, firm or person. An advert is outside only if the firm is not in Dubai, has no such business there and does not aim at the UAE. The DIFC has its own authority.

**The kinds of basis.** Each rule carries one, and the finding must say it.
- **Law** — a binding VARA rule says it (27 rules).
- **Supervisor** — the rule is general, and VARA itself has written how it reads it, in its guidance, a circular or its website. That is not binding, but it is the authority's own view (9 rules).
- **Through a law firm** — another UAE rule that we could not open (1 rule).
- **Our reading** — the rule is general and we found nothing from VARA on this case (1 rule).

**Severity.** FAIL only for Law and Supervisor rules. “Through a law firm” and “Our reading” are FLAG at most. PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads a page from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text from the asset. If the asset has no instance of the trigger, the rule passes (note "rule does not apply").
- **Rewrite suggestions are concrete.** Provide actual text the customer can substitute.
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once what stands behind the point.
- **Never cite a document that is not in the list below.** If a buyer asks “where does it say that?”, the answer is in the Citation line, or it is “nowhere: this is our reading”.
- **What cannot be seen from outside is a question, not a finding:** VARA's confirmation of a bonus (39), a city permit (46), the firm's approval of an agency's work and the archive (14). Ask for it.

---

## Which texts stand behind the rules

**There are no “VARA Marketing Regulations 2023”.** Version 1 of this pack cited them, with sections on “Approval and Notification”, “Risk Disclosures” and “Prohibited Content”. No such text exists, and VARA has no approval step for single campaigns. The rules in force are of 2024. This version corrects that.

- **Regulations on the Marketing of Virtual Assets and Related Activities 2024**: the core. Read in full. Fines go up to AED 10,000,000 for most breaches, up to AED 2,000,000 for agencies, and double for a repeat within a year (schedule 1).
- **Guidance on these Regulations**: VARA's own examples of good and bad adverts. Not binding. Read in full.
- **Market Conduct Rulebook**, the **Issuance Rulebook** with its two annexes, and the rulebooks for **exchange, broker-dealer, custody, lending, and management**: the parts that touch marketing and websites. The Exchange Rulebook has had a part on derivatives since 2026.
- **Circulars of 6 and 28 October 2026** (audit of reserves; public disclosures), the page on endorsements and the questions-and-answers page.
- **Law firms**, for two federal matters only: the advertiser permit for influencers and the new Capital Market Authority.

The full list with links, places and read dates is in `known-texts.csv` in this folder. VARA changes its rulebooks without much notice: the site listed 13 changes in the 30 days before 25 December 2026. Two are in parts that this pack uses (Regulations 2023, III.A and VII, changed on 18 and 21 December); we read them after that. Look at “View Updates” before a large audit.

**What VARA has really acted on.** 5 published penalties and reprimands since 2023 name marketing: OPNX (2023, twice), 7 firms (2024), 19 firms (2025) and Shelbit (2026). In every one of them the firm had **no licence**. We found none against a licensed firm for a missing risk warning, a wrong label or a bonus. That says where the danger is greatest (rules 1, 15, 21, 22), not that the other rules sleep: VARA reviewed the websites of licensed firms in 2026. The list is in `cases.csv`.

**Not covered:** the DIFC and the ADGM, the rules of the federal Capital Market Authority of 2026, the central bank's rules on payment tokens, and general advertising and consumer law of the UAE. Send these to counsel.

---

## The 38 rules

Rules 1, 4, 8, 9, 11, 13, 18, 21, 39, 40 are the public version (on `northpoint.fi/check/vara`). The numbers 3, 19, 20, 25, 26, 30, 31, 33 belonged to rules of version 1; they are retired and are not used again. Rules 39–46 are new in version 2.

### CATEGORY A — Who may market, and to whom (rules 1, 2, 15, 16, 46)

#### Rule 1 — A firm that VARA has licensed for this service stands behind the marketing
- **Binds:** Everyone who markets a virtual-asset service in or targeting the UAE, in Dubai or abroad.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.B.3; VARA Marketing Regulations 2024, I.B.5 · App stores: VARA Marketing Regulations 2024, I.E.3
- **Words of the rule:** “must only be carried out— by a VASP Licensed by VARA to carry out the VA Activity to which the Marketing relates” (VARA Marketing Regulations 2024, I.B.3)
- **Case:** Marketing without a licence is what VARA has really fined: 7 firms in October 2024 (AED 50,000 to 100,000 each), 19 firms in October 2025 (AED 100,000 to 600,000), Shelbit in July 2026 (sum not published).
- **Severity:** FAIL (a service is marketed in or to the UAE and the asset or its owner says that the firm has no VARA licence); FLAG (the asset names no licensed firm: ask who stands behind it); PASS (a licensed firm is named and the public register shows this service)
- **Check:** Two questions. Who is the licensed firm? Does its licence cover this service? Look the name up in VARA’s public register before you write anything. An agency, an influencer or a foreign group company may speak only on behalf of the licensed firm and with its approval. There is no approval of single campaigns by VARA in these rules; do not ask for a “VARA approval reference”. Two things do need a yes from an authority: bonuses (rule 39), and outdoor adverts and events (rule 46). VARA’s questions-and-answers page still says that a firm without a licence may market with a permit; it points to the guidelines of 2023, and the rules of 2024 allow this only at events (rule 44). Do not rely on it. An app for a service may be in a store in Dubai only if a licensed firm owns or controls it, or VARA has approved it.
- **Rewrite pattern:** *"[Service] is provided by [company], licensed by VARA for [activity], licence number [number]."* No such firm: take the UAE out of the campaign for real (rule 15).

#### Rule 2 — Tutorials, news and chat groups: is the exemption earned?
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.A.2; VARA Marketing Regulations 2024, I.D.1; VARA Marketing Regulations 2024, I.D.2; VARA Marketing Regulations 2024, I.D.3 · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 12; VARA guidance on the Marketing Regulations, item 13
- **Words of the rule:** “the overall purpose of the content, taken as a whole and including any promotional material contained in it, is not Marketing” (VARA Marketing Regulations 2024, I.D.2)
- **Severity:** FAIL (a sponsored tutorial or article is shown as neutral); FLAG (a “Learn” page leads to a sign-up, or does not say what the author owns or earns; a chat group is treated as private)
- **Check:** Any post, tutorial, podcast, event or airdrop can be marketing, paid or not. The rules know no difference between a campaign and an ordinary post. A tutorial is exempt only if its purpose as a whole is not marketing, it names the author’s interest, and it carries the volatility warning wherever buying is mentioned. Content that somebody paid for is never “educational”. A chat that 50 people or more can read is not private. Influencers cannot use the exemptions for journalism and education.
- **Rewrite pattern:** Put at the top of the tutorial: *"The author works for [company] and owns [coin]. Virtual assets may lose their value in part or in full and are subject to extreme volatility at times."* Or treat the page as an advert and apply all rules.

#### Rule 15 — Is it aimed at the UAE? The signs must agree
- **Binds:** Everyone, above all firms that say they do not serve the UAE.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.B.1; VARA Marketing Regulations 2024, I.B.5 · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 2
- **Words of the rule:** “Campaigns targeting member states of the Gulf Corporation Council … will by default be deemed to include the UAE” (VARA guidance on the Marketing Regulations, item 2)
- **Case:** OPNX, April 2023: restrictions for UAE residents stood on the website, but not in all other channels and adverts. VARA named that in its written reprimand.
- **Severity:** FAIL (the text says “not for the UAE” and the campaign has selected the UAE or the Gulf as a place); FLAG (one of the other signs is there; or a firm without a licence shows no sign that it keeps the UAE out)
- **Check:** VARA’s own list of signs: an advert on a building, in a local paper or at an event; the UAE or the Gulf chosen as a place; prices in dirham; Emirati dialect or slang; the flag or the Dubai skyline; well-known people from the UAE; a chat group for UAE residents; a promotion plan that names the UAE. A campaign for the whole Gulf counts as aimed at the UAE. Aiming at the UAE counts as aiming at Dubai, unless every single piece says clearly that Dubai is left out; VARA looks at that case by case. One sign can be enough, and a missing sign proves nothing. Blocking UAE visitors counts in your favour.
- **Rewrite pattern:** Take out the signs, block the UAE in the ad settings, on the page and at sign-up, and write: *"Not offered to residents of the United Arab Emirates."* The sentence alone is not enough.

#### Rule 16 — Products for certain investors are shown only to them
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.j · Licensed firms: VARA Market Conduct Rulebook, IV.A.1; VARA Market Conduct Rulebook, IV.A.2; VARA Market Conduct Rulebook, IV.A.3; VARA Market Conduct Rulebook, IV.A.4
- **Words of the rule:** “must exclusively be presented/accessible only to such classifications of investors” (VARA Marketing Regulations 2024, I.C.2.j)
- **Severity:** FAIL (the asset itself says “qualified” or “institutional investors only” and stands where everybody sees it); FLAG (the product looks restricted and no audience is named)
- **Check:** VARA has three classes: retail, qualified and institutional. A qualified person needs knowledge of virtual assets and net assets of at least AED 3,500,000 or a yearly income of AED 700,000. For the net assets, the own home does not count and virtual assets count at half their value. If a product may go to one class only, the advert may be seen by that class only: a line of small print under a public advert does not do it.
- **Rewrite pattern:** Move the product behind a log-in that knows the client’s class, and use a public page that names the service only in general words.

#### Rule 46 — Outdoor adverts and events have their city permit
- **Binds:** Advertising companies and event organisers in Dubai.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.1.b · VARA explains (not binding): VARA FAQ, part 3
- **Words of the rule:** “you are required to apply through the central government advertising system managed by Dubai Municipality” (VARA FAQ, part 3)
- **Severity:** FLAG (billboard, taxi, public transport or an event in Dubai, and no permit is known)
- **Check:** This is the approval step that exists. VARA’s questions-and-answers page says: outdoor adverts for virtual assets go through the advertising system of Dubai Municipality, category “Virtual Asset Activity”; events go through the e-Permit system of the Department of Economy and Tourism, category “VA event”. An audit from outside cannot see a permit: ask for it. The page still links to the older guidelines of January 2023, so ask the city which form it uses today.
- **Rewrite pattern:** Ask the agency for the permit number and keep it with the campaign file.

### CATEGORY B — The risk warning (rules 4, 5, 6, 7)

#### Rule 4 — The two messages every advert for a coin must carry
- **Binds:** Everyone who markets a virtual asset (a coin or token).
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.3.b; VARA Marketing Regulations 2024, I.C.3.c · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.1
- **Words of the rule:** “can lose all the money or other value they invest, and does not benefit from any form of financial protection” (VARA Marketing Regulations 2024, I.C.3.c)
- **Severity:** FAIL (a coin or token is marketed and one of the two messages is missing); FLAG (only a service is marketed and nothing says that money can be lost: our reading); PASS (both messages are there)
- **Check:** Message one: virtual assets may lose their value in full or in part and are extremely volatile. Message two: the owner can lose all the money invested and has no financial protection. Check four points: loss of value, volatility, total loss, no protection. Version 1 of this pack forgot the fourth. “Not financial advice. DYOR.” is VARA’s own example of a warning that does not do it. VARA writes that the messages must be there; it does not ask for one fixed sentence.
- **Rewrite pattern:** *"Virtual assets may lose their value in full or in part and are extremely volatile. You can lose all the money you invest, and no financial protection covers you."*

#### Rule 5 — The warning cannot be missed
- **Binds:** Everyone who markets a virtual asset (a coin or token).
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.3.b; VARA Marketing Regulations 2024, I.C.2.c · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 7
- **Words of the rule:** “include a prominent disclaimer that Virtual Assets may lose their value in full or in part, and are subject to extreme volatility” (VARA Marketing Regulations 2024, I.C.3.b)
- **Severity:** FAIL (small print contradicts the headline, or the warning cannot be read); FLAG (footer only, small or pale letters, on screen for a moment, crowded by other content)
- **Check:** The rule says “prominent”. VARA explains it as unmissable: easy to read or hear, in proportion to the whole advert, close to the main message, not hidden by other content, and there for long enough. A long audio piece repeats it at the start and the end; a video should run it along the bottom all the time. VARA sets no size in points or pixels; never write that it does. Small print that says the opposite of the headline is against the rule itself. If there is no room for the warning, VARA’s advice is another medium: a billboard with a message that needs balance will hardly ever do.
- **Rewrite pattern:** Move the warning beside the headline or the rate, in the size and colour of the body text.

#### Rule 6 — The warning is in a language the audience reads
- **Binds:** Everyone who markets a virtual asset (a coin or token).
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.3.b · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 7
- **Words of the rule:** “languages which are not commonly understood in the market” (VARA guidance on the Marketing Regulations, item 7)
- **Severity:** FLAG
- **Check:** VARA counts a language that is not commonly understood in the market among the faults of a warning. We found no VARA rule that asks for Arabic. So: an advert in Arabic has its warning in Arabic, an advert in Russian has it in Russian. An advert in English with an English warning passes.
- **Rewrite pattern:** Translate the warning and have a native speaker read it.

#### Rule 7 — Gains are shown together with the risk
- **Binds:** Everyone.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.2.a · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 3
- **Words of the rule:** “should not emphasise or exaggerate potential benefits or investment returns without indicating relevant risks” (VARA guidance on the Marketing Regulations, item 3)
- **Severity:** FLAG
- **Check:** A rate, a reward or a price rise stands in the advert: the risk stands beside it. VARA writes that marketing should not stress or exaggerate possible gains without showing the risks, and should not leave out or hide important facts. Adverts to a wide public need more on risk than adverts to professionals.
- **Rewrite pattern:** *"Up to X % a year. The rate changes, the coin can lose its value, and you wait Z days to get it back."*

### CATEGORY C — Promises, haste and ease (rules 8, 9, 10, 17, 40, 41, 13)

#### Rule 8 — Never “safe”, “low risk” or “guaranteed”
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.e; VARA Marketing Regulations 2024, I.C.2.c · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.1
- **Words of the rule:** “not state or imply that investments are safe, low risk or that returns are guaranteed” (VARA Marketing Regulations 2024, I.C.2.e)
- **Severity:** FAIL (says or hints that an investment is safe, low in risk or that a return is certain); FLAG (“passive income”, “steady”, “worry-free” with no word on risk)
- **Check:** Here VARA’s text is sharper than the EU’s: “safe” and “low risk” are named in the rule, and a hint is enough. “#UPONLY” and “best coins which will moon” are VARA’s own examples of a hint. Read what the word is about: “safe” about the investment fails; “keys are kept offline” about storage is rule 35. “Stablecoin with guaranteed value”: rules 27 to 29.
- **Rewrite pattern:** Name the chance and the risk in the same sentence: *"You may earn rewards. They are not guaranteed, and the coin can lose its value."*

#### Rule 9 — Price goals and forecasts
- **Binds:** Everyone. Firms licensed to manage virtual assets have a rule of their own.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.2.d; VARA Marketing Regulations 2024, I.C.2.e · Licensed managers: VARA VA Management and Investment Services Rulebook, II.C.1; VARA VA Management and Investment Services Rulebook, II.C.2 · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.1; VARA guidance on the Marketing Regulations, part II.G.2
- **Words of the rule:** “shall verify factual information against appropriate and reliable source materials” (VARA VA Management and Investment Services Rulebook, II.C.2)
- **Severity:** FAIL (a price goal or a rise is stated as certain: “will reach”, “going to 10x”, “will moon”); FLAG (an expected or projected return without the basis beside it)
- **Check:** The rules do not name forecasts. They forbid misleading statements and any hint of a certain return, and VARA reads “will moon” that way. It looks at the whole message, emojis included; no single word or emoji is forbidden as such. A firm that manages assets for clients must check facts against reliable sources before it makes a promise or a forecast.
- **Rewrite pattern:** Take the goal out. If you must show an expected rate: say what it is based on, for which period, and that it can be zero.

#### Rule 10 — Past gains carry the statement beside them
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.g · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.4
- **Words of the rule:** “not state or imply that past performance of investments guarantees, or is indicative of future results” (VARA Marketing Regulations 2024, I.C.2.g)
- **Severity:** FAIL (past gains are shown as a sign of future ones, or no statement stands beside them); FLAG (the statement is there but far away or small)
- **Check:** “It did 100x before”, “returned 340 % in 2024”, a chart that only goes up. VARA gives two model sentences and wants one of them in the main part of the advert, easy to read and close to the figure.
- **Rewrite pattern:** *"This refers to past performance and is not a reliable indicator of future performance."*

#### Rule 17 — Investing is not shown as easy or trivial
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.f; VARA Marketing Regulations 2024, I.C.2.c · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.2
- **Words of the rule:** “not state or imply that investment decisions are trivial, simple, or easy” (VARA Marketing Regulations 2024, I.C.2.f)
- **Severity:** FAIL (the decision to invest is shown as simple, easy or without effort; the advert plays on inexperience); PASS (a true statement about the service, such as the time a sign-up takes)
- **Check:** VARA draws the line itself. “Zero effort for unlimited upside” is against the rule. “No minimum investment” and “start investing in minutes” are allowed if they are true and the whole is balanced. So test the decision, not the sign-up. “Even if you know nothing about crypto” fails: the rules forbid playing on inexperience.
- **Rewrite pattern:** Describe the service, not the decision: *"Opening an account takes about ten minutes. Take longer to decide whether to invest."*

#### Rule 40 — No haste, no fear of missing out
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.h · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.A.5; VARA guidance on the Marketing Regulations, part II.G.2
- **Words of the rule:** “not state or imply any urgency, or create a fear of missing out” (VARA Marketing Regulations 2024, I.C.2.h)
- **Severity:** FAIL (urges to act now because the price will rise or the chance will pass); FLAG (countdown, “last chance”, “only today”, “spots left” on a sign-up or a bonus)
- **Check:** “Don’t miss the bull run this time” is VARA’s own bad example. “Who’s getting ready to trade?” with rockets before a listing is another. A date for a listing or a network change is a fact and may be stated. A bonus that ends tomorrow creates haste as well (rule 39).
- **Rewrite pattern:** Give the date without the push: *"[Coin] can be traded from 3 March. Take the time you need to decide."*

#### Rule 41 — No buying on credit
- **Binds:** Everyone, except a firm that VARA has licensed to give such credit.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.i
- **Words of the rule:** “using credit or other interest accruing facilities, unless the subject Entity of the Marketing is Licensed by VARA to provide such credit” (VARA Marketing Regulations 2024, I.C.2.i)
- **Severity:** FAIL (invites people to buy virtual assets with a loan, instalments or a credit line, and the firm behind it is not licensed for that); FLAG (“buy with your credit card” as an argument)
- **Check:** “Buy now, pay later”, “buy bitcoin in instalments”, “use your credit card”, “borrow and invest”. A list of payment methods that contains cards is not an invitation (our reading). Trading on margin is rule 42.
- **Rewrite pattern:** Take the credit out: *"Pay by bank transfer or debit card."*

#### Rule 13 — No call to buy or sell a coin, whoever says it
- **Binds:** Everyone who markets a virtual asset (a coin or token).
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.3.a · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.G.1; VARA guidance on the Marketing Regulations, part II.G.3
- **Words of the rule:** “not include a call to buy, or other messaging seeking, instructing or directing the purchase and/or sale of the Virtual Asset” (VARA Marketing Regulations 2024, I.C.3.a)
- **Severity:** FAIL (“buy”, “sell”, “get in”, “grab”, “stock up on” a named coin); PASS (the coin is described in facts, or a service is named: “trade on our exchange”)
- **Check:** About a coin you may inform, but you may not say “buy”. A page with facts, no word on how to buy, and the warning is VARA’s good example. The rule is about coins and tokens; “open an account” for a licensed service is not covered by it (our reading). It holds for a founder in a podcast as well as for a celebrity. We found no VARA ban on famous people; a well-known face from the UAE counts as a sign that the advert is aimed at the UAE (rule 15).
- **Rewrite pattern:** *"[Coin] is used to pay fees on the [name] network. Supply, risks and white paper: [link]."* No “buy”, no price goal.

### CATEGORY D — Paid posts, agencies and bonuses (rules 11, 12, 14, 39, 43)

#### Rule 11 — Marketing looks like marketing, and paid posts say so
- **Binds:** Everyone; influencers in full.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.b; VARA Marketing Regulations 2024, I.C.2.k; VARA Marketing Regulations 2024, I.D.4 · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 4; VARA guidance on the Marketing Regulations, item 5; VARA guidance on the Marketing Regulations, part II.E
- **Words of the rule:** “a clear and prominent notification that such content was posted, publicised or otherwise presented as part of a remunerated arrangement” (VARA Marketing Regulations 2024, I.C.2.k)
- **Severity:** FAIL (a post was made for money, tokens or a gift and does not say so; an advert looks like news or advice); FLAG (the label is there but hard to see)
- **Check:** VARA’s test: a clear label in a prominent place of every single post. “ad”, “advertisement”, “promoted”, “sponsored by [firm]”, “paid partnership with [firm]” do it. “#spon” does not. A line in the profile does not. A label in the corner of the picture that blends in does not. If the sponsor is not plain from the post, name it. Free tokens and gifts count as payment.
- **Rewrite pattern:** First line of the post: *"Ad. Paid partnership with [firm]."* Use the platform’s own label as well.

#### Rule 12 — The influencer holds the UAE advertiser permit
- **Binds:** People who publish adverts on social media in the UAE: citizens, residents and visitors.
- **Basis:** Through a law firm
- **Citation:** Basis: another UAE rule, read through a law firm · Everyone: VARA Marketing Regulations 2024, I.D.4; VARA Marketing Regulations 2024, I.C.1.b · Other UAE rules (read through a law firm): Al Tamimi & Company on the UAE Advertiser Permit, 2025; Al Tamimi & Company on the UAE Advertiser Permit, part 2, 2026
- **Words of the rule:** “must comply with these Marketing Regulations in full, as well as all requirements of relevant authorities” (VARA Marketing Regulations 2024, I.D.4)
- **Severity:** FLAG at most (the text of the rule was not opened)
- **Check:** VARA’s rule sends influencers to “all requirements of relevant authorities”. One of them is the Advertiser Permit of the UAE Media Council, in force since autumn 2025, as a Gulf law firm describes it: whoever publishes adverts on social media in the UAE needs it, paid or not; the number must be shown on the account; visitors get theirs through a licensed agency; a company cannot hold it, only a person. Ask for the number before the contract, and look for it on the account.
- **Rewrite pattern:** Contract line: *"You hold a valid Advertiser Permit for the whole campaign and show its number on your account."* Keep a copy.

#### Rule 14 — Agencies and partners: approval first, records for eight years
- **Binds:** The firm that orders, and the agency, partner or influencer that works for it.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.5.a; VARA Marketing Regulations 2024, I.C.5.b; VARA Marketing Regulations 2024, I.C.4 · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.E
- **Words of the rule:** “must obtain approval from the instructing Entity prior to carrying out any Marketing on their behalf” (VARA Marketing Regulations 2024, I.C.5.b)
- **Severity:** FAIL (a partner’s material runs and the firm says that it never approved it); FLAG (no written approval, no check of the licence, or no archive: ask)
- **Check:** The firm stays responsible for what its agency does. The agency must check that the firm may market in the UAE at all, must have the firm’s approval before anything runs, and can be fined itself (up to AED 2,000,000 per breach). Everybody who markets keeps every advert and where it ran for eight years. From outside none of this can be seen; it is a list of questions.
- **Rewrite pattern:** Contract lines: we approve each piece before it runs; you carry our warning and the paid label; you take a piece down when we ask; both sides keep a copy and the media plan for eight years.

#### Rule 39 — Every bonus has VARA’s confirmation
- **Binds:** Everyone who offers an incentive for a virtual asset or a service.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.l; VARA Marketing Regulations 2024, I.C.2.h · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 6; VARA guidance on the Marketing Regulations, part II.F.1
- **Words of the rule:** “must receive a compliance confirmation from VARA, and comply with all conditions or restrictions notified by VARA” (VARA Marketing Regulations 2024, I.C.2.l)
- **Severity:** FAIL (the bonus is larger or louder than the risk warning, or it is open for a very short time); FLAG (any bonus: ask for VARA’s confirmation, it cannot be seen from outside)
- **Check:** Sign-up bonus, first-trade bonus, referral reward, gift, discount, extra for a larger sum. VARA must have confirmed it before it runs, and its conditions must be kept. The bonus must stay open long enough not to create haste, and must not draw the eye away from the risk. If a discount ends, the normal price stands beside it with the same weight. Research and tools are not a bonus. A free keepsake without real value is VARA’s example of a harmless one.
- **Rewrite pattern:** *"New clients pay no trading fee until 31 March. After that the fee is X %. Virtual assets can lose all their value."* Keep VARA’s confirmation with the campaign file.

#### Rule 43 — Airdrops go only to people who asked for them
- **Binds:** Everyone who sends out a virtual asset.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.3.d; VARA Marketing Regulations 2024, I.A.2 · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 8; VARA guidance on the Marketing Regulations, part II.B.2
- **Words of the rule:** “without prior consent, or a clear expression of interest from the owner of the VA Wallet” (VARA Marketing Regulations 2024, I.C.3.d)
- **Severity:** FAIL (tokens are sent to wallets that did not ask); FLAG (an airdrop is announced and nothing says how one signs up, or the warning of rule 4 is missing)
- **Check:** An airdrop is marketing, and it needs a yes first: consent, or a clear sign of interest, such as a click after scanning a code. The two messages of rule 4 belong on the flyer or on the page the code opens. If the tokens are a reward for signing up or trading, rule 39 applies as well.
- **Rewrite pattern:** *"Tick this box if you want to receive [token] in your wallet. It can lose all its value."*

### CATEGORY E — Licences, authorities and forbidden coins (rules 18, 21, 22, 23, 24)

#### Rule 18 — No marketing of coins that hide their trail
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.B.4 · Licensed firms: VARA Regulations 2023, II.C.1 · What it means: VARA Marketing Regulations 2024, schedule 2
- **Words of the rule:** “The Marketing of any Anonymity-Enhanced Cryptocurrencies in or targeting the UAE … is strictly prohibited in the Emirate” (VARA Marketing Regulations 2024, I.B.4)
- **Severity:** FAIL (a coin is praised because payments with it cannot be traced; or the firm says itself that it cannot trace it); FLAG (a coin known for hidden payments, such as Monero, is promoted: ask how the firm traces it)
- **Check:** The rule gives a meaning, not a list of names: a coin whose payments or owners cannot be traced on the public ledger and for which the firm has no means to trace them. VARA names no coin. Our own list for a first look: Monero, Zcash, Dash, Grin, Beam, Firo, and mixing services.
- **Rewrite pattern:** Take the coin out of every page and advert that can be seen from the UAE.

#### Rule 21 — VARA permits, it does not praise
- **Binds:** Everyone.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Marketing Regulations 2024, I.C.2.d; VARA Regulations 2023, III.A.3 · Issuers: VARA Issuance Rulebook, I.E.5 · Exchanges with derivatives: VARA Exchange Services Rulebook, V.E.2 · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 3; VARA notice regarding endorsements
- **Words of the rule:** “must not describe itself in whatever terms as— a VASP or otherwise authorised or Licensed by VARA” (VARA Regulations 2023, III.A.3)
- **Case:** VARA warned about firms that falsely claim a part in Dubai’s project for tokenised real estate (April 2025 and February 2026), and said that KuCoin misrepresented its licensing status (alert of March 2026; fine in June 2026 for service without a licence).
- **Severity:** FAIL (“VARA-approved token”, “endorsed by VARA”, “government-backed”; a firm without a licence calls itself licensed or approved; a claimed part in a government project that is not on record); FLAG (the licence is the main argument of the advert)
- **Check:** A licence is for the firm and the activity. It says nothing about a coin, a return or safety. VARA writes that nobody may present its approval of a token as a sign of quality. An application, a preparatory permit or a talk with VARA is not a licence. Check the public register.
- **Rewrite pattern:** *"[Company] is licensed by VARA for [activity], licence number [number]."* One line, not in the headline.

#### Rule 22 — The licence covers the service in the advert
- **Binds:** Licensed firms.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA Marketing Regulations 2024, I.B.3; VARA Market Conduct Rulebook, V.A.2; VARA Custody Services Rulebook, IV.A.1; VARA Exchange Services Rulebook, IV.A.1; VARA Exchange Services Rulebook, V.A.2
- **Words of the rule:** “by a VASP Licensed by VARA to carry out the VA Activity to which the Marketing relates” (VARA Marketing Regulations 2024, I.B.3)
- **Severity:** FAIL (the advert offers a service that the register does not show for this firm); FLAG (“fully licensed”, “regulated exchange” without the activity)
- **Check:** VARA licenses by activity: advisory, broker-dealer, custody, exchange, lending and borrowing, management and investment, transfer and settlement, and the issue of stable-value tokens. Staking from custody, margin trading and derivatives need an extra permission that is written in the licence.
- **Rewrite pattern:** *"[Company] is licensed by VARA for broker-dealer services. Custody is provided by [other firm], licensed by VARA for custody."*

#### Rule 23 — “Regulated in the UAE” names the authority and the place
- **Binds:** Everyone.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.2.a; VARA Marketing Regulations 2024, I.C.2.d · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 3 · Other UAE rules (read through a law firm): CMS on the UAE Capital Market Authority, 2026
- **Words of the rule:** “should clearly state the regulatory status of any product, service and/or platform involved” (VARA guidance on the Marketing Regulations, item 3)
- **Severity:** FLAG; FAIL if a licence in one place is shown as valid for the whole country
- **Check:** VARA is the authority for Dubai without the financial centre DIFC. The DIFC, the financial centre ADGM in Abu Dhabi and the federal level have authorities of their own. The federal one is called Capital Market Authority since 1 January 2026; until then it was the Securities and Commodities Authority (SCA). New federal rules for virtual assets came in 2026. We have read them only through law firms, and how they fit with VARA’s is an open question: send the customer to counsel for anything outside Dubai.
- **Rewrite pattern:** *"Licensed by VARA in Dubai (not in the DIFC)."* If several companies serve the country, name company, place and authority one by one.

#### Rule 24 — “Sharia-compliant”: say who checked what
- **Binds:** Everyone.
- **Basis:** Our reading
- **Citation:** Basis: a general VARA rule, our own reading of it · Everyone: VARA Marketing Regulations 2024, I.C.2.d
- **Words of the rule:** “not contain any inaccurate or misleading information” (VARA Marketing Regulations 2024, I.C.2.d)
- **Severity:** FLAG
- **Check:** We found no word on Sharia in VARA’s marketing rules, its guidance or the seven rulebooks we searched. So this is our reading of “not misleading”: a reader must be able to check the claim. Ask for the name of the board or scholar, the date, and the product it covers. A certificate for one product says nothing about the whole exchange. We do not judge colours, crescents or design.
- **Rewrite pattern:** *"[Product] was reviewed by [board], [date]. The opinion: [link]. It covers this product only."* Without that, take the claim out.

### CATEGORY F — Stable-value tokens and new tokens (rules 27, 28, 29, 32, 34)

#### Rule 27 — “Stablecoin” and “stable value”: only for a licensed issuer
- **Binds:** Everyone who markets such a token in Dubai, exchanges included.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Everyone: VARA Issuance Rulebook, annex 1, III.E.1; VARA Issuance Rulebook, annex 2, III.F.1
- **Words of the rule:** “No Entity may, in the Marketing of any Virtual Asset in the Emirate, use the term ‘stablecoin’” (VARA Issuance Rulebook, annex 2, III.F.1)
- **Severity:** FAIL (says or hints that a token keeps its value, and the speaker is not VARA’s licensed issuer of it); FLAG (an exchange uses the word “stablecoin” as the name of a group of coins)
- **Check:** Two strict rules. For a token on a currency: nobody may use words that suggest it is kept stable against that currency, unless he is licensed to issue it and follows the rules. For all virtual assets: the word “stablecoin” itself is kept for licensed issuers of tokens backed by real assets. Read word for word, the second rule even covers an exchange that has a menu item “Stablecoins”. We do not know how VARA applies it there: flag it and send the question to counsel. A token on the dirham is outside VARA’s rules; the central bank decides on it.
- **Rewrite pattern:** Name the coin and the facts: *"USDC, issued by Circle, refers to the US dollar."* Leave out “stable”, “pegged”, “always worth 1 dollar”.

#### Rule 28 — “1:1 backed” rests on a monthly audit
- **Binds:** Licensed issuers of a token on a currency; everyone else for the truth of the claim.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Issuers: VARA Issuance Rulebook, annex 1, II.B.1; VARA Issuance Rulebook, annex 1, II.B.2; VARA Issuance Rulebook, annex 1, III.B.1; VARA Issuance Rulebook, annex 1, III.D.1 · Everyone: VARA Marketing Regulations 2024, I.C.2.d
- **Words of the rule:** “the value and composition of the Reserve Assets, as independently audited” (VARA Issuance Rulebook, annex 1, II.B.1)
- **Severity:** FAIL (the issuer claims full backing and the website shows no audited figures from the last months); FLAG (somebody else repeats the claim without a link to them)
- **Check:** A licensed issuer must hold at least 100 % in reserve, have it audited every month by an independent firm and publish each month: number and value of tokens, value and kind of the reserves, and a sentence whether the backing was complete. So the claim is easy to check: is last month’s report there?
- **Rewrite pattern:** *"On 30 November 2026 every token was backed by at least 100 % reserves: [kind of assets]. Checked by [auditor]. Monthly reports: [link]."*

#### Rule 29 — The two sentences in every advert of a licensed issuer
- **Binds:** Licensed issuers of a token on a currency or on real assets.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Issuers: VARA Issuance Rulebook, annex 1, III.E.2; VARA Issuance Rulebook, annex 2, III.F.2; VARA Issuance Rulebook, annex 1, III.C.1; VARA Issuance Rulebook, annex 1, III.C.3
- **Words of the rule:** “the holders of the FRVA have the right to redeem the FRVA at par, and whether such right is directly enforceable” (VARA Issuance Rulebook, annex 1, III.E.2)
- **Severity:** FAIL (one of the sentences is missing in an advert of the issuer); PASS (somebody else speaks: then rule 27)
- **Check:** Sentence one, for a token on a currency: holders have the right to get it back at par, and whether they can demand that from the issuer directly. Sentence two, for both kinds: no investor protection and no deposit guarantee covers the token. Redeeming is free of charge, and a client of the issuer gets the money within one working day. If only clients of the issuer can redeem directly, say so; the white paper must say it as well.
- **Rewrite pattern:** *"Holders can redeem [token] at par at any time and can demand this from [issuer] directly. [Token] is not covered by any investor protection or deposit guarantee scheme."*

#### Rule 32 — White paper and risk statement come before the first advert
- **Binds:** Issuers in Dubai, and the licensed distributor who sells for them.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Issuers: VARA Issuance Rulebook, III.B.4; VARA Issuance Rulebook, III.C.1; VARA Issuance Rulebook, I.E.1; VARA Issuance Rulebook, I.E.5; VARA Issuance Rulebook, II.1.d · Everyone: VARA Marketing Regulations 2024, I.C.2.d
- **Words of the rule:** “Issuers must publish the Whitepaper prior to making the Virtual Asset available to the public, including any offer or Marketing” (VARA Issuance Rulebook, III.B.4)
- **Severity:** FAIL (a sale or a launch is advertised and no white paper is published; the advert says something else than the paper; the distributor is not licensed); FLAG (the paper opens only after sign-up, or the separate risk statement is missing)
- **Check:** The order is fixed: paper first, then offer or advert. The paper stands in one place that everybody can open and that a machine can read. A risk statement stands beside it as a paper of its own. A token that is neither on a currency nor on real assets may be placed only through a licensed distributor. Compare supply, dates, rights and use in the advert with the paper. That a new token counts as “approved by VARA” because nobody objected is false: the rules say so themselves. Tokens that cannot be transferred, and shop vouchers, are exempt.
- **Rewrite pattern:** *"White paper and risk statement of [date]: [link]. Placed by [distributor], licensed by VARA."* If something changed, change the paper first.

#### Rule 34 — Facts about a coin are complete: supply, value, falls, audit
- **Binds:** Licensed exchanges and brokers on their website; for adverts our reading of “balanced”.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA Exchange Services Rulebook, II.B.1.c; VARA Broker-Dealer Services Rulebook, I.B.1.c · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 3; VARA circular, 28 October 2026, part 4.4
- **Words of the rule:** “market capitalisation and fully diluted value” (VARA Exchange Services Rulebook, II.B.1.c)
- **Severity:** FAIL (a licensed exchange or broker offers a coin and its website has no such facts for it); FLAG (facts are missing for some coins, or there is only a link to another site; an advert shows the part on sale and not the total)
- **Check:** For each coin offered: name and symbol, date of issue, market value now and with all coins counted, coins in circulation as a share of the maximum, date of the last independent check of the code, and the largest fall in price with its date. Brokers also show the highest and lowest price. In June 2026 VARA looked at its firms’ websites: the facts were missing for some coins, or replaced by a link to a price site. It wrote that this does not do.
- **Rewrite pattern:** One page per coin with the same fields for all. In adverts: *"100 million of 1 billion tokens are on sale."*

### CATEGORY G — Custody, lending, trading and managed products (rules 35, 36, 37, 38, 42)

#### Rule 35 — “Secure”, “protected”, “segregated”: say how
- **Binds:** Licensed firms that hold client assets; everyone for the truth of the claim.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.2.c; VARA Marketing Regulations 2024, I.C.2.d · Licensed firms: VARA Exchange Services Rulebook, II.B.1.d; VARA Broker-Dealer Services Rulebook, I.B.1.g; VARA Custody Services Rulebook, II.B.1.c · VARA explains (not binding): VARA circular, 28 October 2026, part 4.5; VARA circular, 28 October 2026, part 4.6; VARA circular, 6 October 2026
- **Words of the rule:** “may be subject to fraud, manipulation, theft, including through hacks and other targeted schemes” (VARA Marketing Regulations 2024, I.C.2.c)
- **Severity:** FAIL (“unhackable”, “cannot be stolen”, “100 % safe”); FLAG (“secure”, “protected”, “segregated”, “fully reserved” with no word on how, who holds the assets and who checked)
- **Check:** The rules want marketing that does not contradict one fact: virtual assets can be stolen, also by hackers, and may have no legal protection. In October 2026 VARA wrote that “protected”, “secure” and “segregated” alone are too broad. Good practice for it: explain money and coins separately, how they are kept apart from the firm’s own, and name the custodian. For “proof of reserves” ask for the independent audit report; VARA has published what that report must contain.
- **Rewrite pattern:** *"Your coins are kept apart from ours in wallets at [custodian], licensed by VARA. Checked by [auditor] on [date]: [link]. They can still be lost or stolen."*

#### Rule 36 — “Earn” and lending: what the client gets and what can go wrong
- **Binds:** Firms licensed for lending and borrowing.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA Lending and Borrowing Services Rulebook, I.C.1; VARA Lending and Borrowing Services Rulebook, I.B.1.g; VARA Lending and Borrowing Services Rulebook, I.D.1; VARA Lending and Borrowing Services Rulebook, I.D.4
- **Words of the rule:** “may be at risk, including the types and nature of such risks, and a statement on the likelihood and severity of any losses” (VARA Lending and Borrowing Services Rulebook, I.B.1.g)
- **Severity:** FAIL (the website offers interest and does not show rate, kind of rate and coin it is paid in; or no statement that the coins are at risk); FLAG (the advert shows the rate alone)
- **Check:** The firm must clearly show: in which coin the interest is paid, the yearly rate and whether it is fixed or can change, whether it is an estimate and how it was made, how often it is paid, and simple or compound. Beside it: that the client’s coins are used and can be lost, and how likely that is. The firm must also say which client classes may use the service. If a partner’s website offers the product, the same facts must stand there.
- **Rewrite pattern:** *"At present 4 % a year in USDC, paid weekly. The rate changes and is an estimate based on [basis]. We lend your coins; if a borrower fails you can lose them."*

#### Rule 37 — Comparisons and “best”: fair, dated, with a basis
- **Binds:** Everyone.
- **Basis:** Supervisor
- **Citation:** Basis: a general VARA rule, as VARA itself explains it · Everyone: VARA Marketing Regulations 2024, I.C.2.a · Licensed firms: VARA Broker-Dealer Services Rulebook, I.B.1.d; VARA Exchange Services Rulebook, II.B.1.e · VARA explains (not binding): VARA guidance on the Marketing Regulations, item 3; VARA circular, 28 October 2026, part 4.2
- **Words of the rule:** “it should be presented in a fair, balanced, and meaningful manner” (VARA guidance on the Marketing Regulations, item 3)
- **Severity:** FLAG; FAIL if the claim is false
- **Check:** “Lowest fees”, “deepest liquidity”, “best price”, “number 1 in Dubai”. VARA asks that a comparison with rivals is fair, balanced and meaningful. Ask: compared with whom, on what day, measured how? For “best price”: the firm must publish how it sets its prices, and VARA wrote in October 2026 that “market conditions” or “liquidity providers” explain little.
- **Rewrite pattern:** *"Lowest trading fee of the six VARA-licensed exchanges we compared on [date] (table)."* Or leave the word out.

#### Rule 38 — Managed products: “staking rewards” must come from staking
- **Binds:** Firms licensed to manage and invest virtual assets.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA VA Management and Investment Services Rulebook, II.G.1; VARA VA Management and Investment Services Rulebook, II.C.1; VARA VA Management and Investment Services Rulebook, I.B.1
- **Words of the rule:** “unless the payments actually made to clients by the VASP directly originate from such ‘staking’ rewards” (VARA VA Management and Investment Services Rulebook, II.G.1)
- **Severity:** FAIL (payments are called staking rewards and come from somewhere else; a promise or a forecast is known to be false); FLAG (source of the reward, fees or conflicts are not named)
- **Check:** The only advert rule in this rulebook is sharp: a manager may speak of staking rewards only if the money paid to clients comes straight from staking. Otherwise it is a yield and must be called one. On the website also: conflicts of interest, how clients can withdraw in stormy markets, and how losses can arise.
- **Rewrite pattern:** *"The payout comes from lending, not from staking."* Or show the address or validator the rewards come from.

#### Rule 42 — Leverage: at most 5 to 1 for ordinary clients, and only with permission
- **Binds:** Licensed exchanges and brokers.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA Exchange Services Rulebook, IV.A.1; VARA Broker-Dealer Services Rulebook, III.A.1; VARA Exchange Services Rulebook, V.A.2; VARA Exchange Services Rulebook, V.G.8; VARA Exchange Services Rulebook, V.E.1; VARA Exchange Services Rulebook, V.E.2; VARA Exchange Services Rulebook, schedule 1; VARA Broker-Dealer Services Rulebook, schedule 1
- **Words of the rule:** “VASPs shall not permit Retail Investors to use or access ETD Services with greater than 5-to-1 leverage” (VARA Exchange Services Rulebook, V.G.8)
- **Severity:** FAIL (more than 5x is offered to everybody; margin or derivatives are offered and the licence does not name them; the two notices for derivatives are missing on the website); FLAG (leverage without a word on who may use it)
- **Check:** Margin trading and derivatives need a permission that is written in the licence. An ordinary client must put up at least 20 % of the position, so 5x is the limit; “100x” in a public advert fails. Qualified and institutional clients follow the firm’s own policy. A firm with derivatives must show on its website a prominent risk notice and a prominent line that VARA’s approval is no endorsement of the product. Before a client may trade derivatives, the firm must test whether they suit him or her, so “start in seconds” is not true.
- **Rewrite pattern:** *"Up to 5x for retail clients after a suitability test. You can lose the whole margin in minutes. VARA’s approval of our derivatives service is not an endorsement of any product."*

### CATEGORY H — Events and the website of a licensed firm (rules 44, 45)

#### Rule 44 — At an event: what a firm without a licence may show
- **Binds:** Firms without a VARA licence at an event in Dubai, and the organisers.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Exhibitors without a licence: VARA Marketing Regulations 2024, I.F.1 · Organisers: VARA Marketing Regulations 2024, I.F.2 · VARA explains (not binding): VARA guidance on the Marketing Regulations, part II.B
- **Words of the rule:** “they do not permit any residents of the UAE to sign-up, or onboard as a client, at the event” (VARA Marketing Regulations 2024, I.F.1)
- **Severity:** FAIL (UAE residents can sign up at the stand; the notice “not licensed by VARA” is missing); FLAG (gifts for signing up; flyers used outside the event; the organiser has no list of visitors or no signed undertakings)
- **Check:** A firm without a licence may show at the stand: name, logo, kinds of service, fees, and explanations or a demo. It may not sign up anybody who lives in the UAE, and it must show prominently that it is not licensed or regulated by VARA. It needs a licence wherever it does serve clients. The permission ends at the door: no flyers in the city, no mails to visitors afterwards. Speakers may explain, not recommend. Organisers keep a list of visitors with name, age and country, and a signed undertaking from every exhibitor.
- **Rewrite pattern:** Sign at the stand: *"[Company] is not licensed or regulated by VARA and may not carry out virtual-asset activities in or from Dubai. No sign-up for UAE residents."*

#### Rule 45 — The website shows licence, people and risks
- **Binds:** Licensed firms.
- **Basis:** Law
- **Citation:** Basis: VARA rule, binding · Licensed firms: VARA Market Conduct Rulebook, V.A.1; VARA Market Conduct Rulebook, V.A.2; VARA Market Conduct Rulebook, V.A.3; VARA Market Conduct Rulebook, V.B.1 · VARA explains (not binding): VARA circular, 28 October 2026, part 1; VARA circular, 28 October 2026, part 4.1
- **Words of the rule:** “VASPs shall publish the Licence number issued to them by VARA” (VARA Market Conduct Rulebook, V.A.1)
- **Severity:** FAIL (the licence number, the licensed activities or the risk statement cannot be found on the website); FLAG (hard to find, out of date, only as a picture, or the validity period, the limits of the licence or the responsible persons are missing)
- **Check:** On the website, easy to find and readable by a machine: the licence number; every licensed activity with its limits and period; the names of the responsible persons; and a risk statement with five points (loss of value and volatility, transfers that may fail or cannot be undone, no buyers, public ledger, fraud and theft without legal protection). VARA reviewed its firms’ websites from June 2026 and wrote in October what it had found: incomplete, hard to find, out of date. This is the check we can do best from outside.
- **Rewrite pattern:** One page “Licence and risks”, linked from every footer, as text and with the date of the last change.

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
=== VARA AUDIT — {asset_id} ===
Asset type: {type}
Submitted: {timestamp UTC}
Audience: {target list — e.g. "UAE residents, Dubai emirate" or "global ex-restricted"}
Activity class: {Exchange / Broker-Dealer / Custody / Lending & Borrowing / VA Management / VA Issuance / N/A}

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
  "audience": "...",
  "activity_class": "...",
  "asset_excerpt": "(first 200 chars)",
  "verdict": "ALL CLEAR | ATTENTION | DO NOT SHIP",
  "fail_count": N,
  "flag_count": M,
  "pass_count": K,
  "rules": [{"id": ..., "title": ..., "citation": ..., "status": "pass|flag|fail",
             "message": ..., "evidence": ..., "suggestion": ...}, ...],
  "reviewer": "AI + Jukka stamp",
  "review_url": "https://northpoint.fi/check/vara/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: VARA Marketing Self-Audit Pro v2.0.0 · 38 rules · MIT · northpoint.fi/skills/vara?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"VARA Marketing Self-Audit Pro","version":"2.0.0","rules":38,"license":"MIT","url":"https://northpoint.fi/skills/vara?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all 38 rules and produces the analysis. Jukka reviews and stamps before delivery to the customer. The cases where the AI should explicitly flag for Jukka's attention:

1. **No licensed firm can be found behind a service (rule 1).** This is what VARA fines. The answer is a business decision, not a text; the customer needs counsel.
2. **A token on a currency or real assets, or the word “stablecoin” (rules 27 to 29).** The rule is strict and we do not know how VARA applies it to exchanges.
3. **A launch or a sale of a new token (rule 32).** Jukka stamps every one.
4. **Derivatives or leverage (rule 42).** New rules of 2026.
5. **A claim about Sharia (rule 24).** We have no text for it; Jukka reads every one.
6. **The asset triggers ≥3 FAILs.** Severity threshold for human review.
7. **The customer is in their first three weeks of using this pack.** Onboarding period — every audit gets human review for calibration.

For all other cases, the AI's output goes to the customer's Notion workspace + email digest within the SLA.

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output must include the standard disclaimer at the top. No lawyer has read this pack.
- **Audit-history rows are evidence.** Every audit, regardless of outcome, is logged in the customer's Notion Audit History database, with the version of this pack.
- **A rule changes only with a text in hand.** Before a citation goes in, the text is opened, the place noted, and a row added to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the VARA texts again every three months.
- **VARA’s website may be read, not copied.** Its terms allow personal, non-commercial copies only. Quote a rule in 25 words or fewer, name the place and link it.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
