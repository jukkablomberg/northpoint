---
name: mas-marketing-self-audit-pro
description: Full MAS (Singapore) marketing self-audit for cryptoasset and Digital Payment Token (DPT) services. Invoke when you submit a marketing asset (banner, ad, landing page, email, X post, video script, whitepaper excerpt, KOL contract, press release, MRT/bus creative, app store listing) that may reach Singapore consumers, for the full 29-rule audit. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the MAS text it rests on and says whether we have read that text ourselves.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.0.0
  authored: 2026-05-21
  published: 2026-09-03
  revised: 2026-12-25
  jurisdiction: Singapore (MAS)
---

# MAS Marketing Self-Audit Pro — 29 Rules

This is the engine that powers the full audit behind `northpoint.fi/check/mas`. The public version checks 10 rules (1, 3, 4, 7, 8, 11, 12, 17, 19, 30). This skill checks all 29.

**Not for a paid audit yet.** 8 of the 29 rules rest on MAS texts that we have read only through law firms. Each rule says so in the line “Text seen”. Somebody must open those texts on the MAS website first.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit a marketing asset (text, URL, or PDF excerpt) plus optional metadata: asset type, where it will run, whether Singapore is meant, who speaks (licensed firm, exempt firm, bank, firm abroad, partner, influencer), the kind of client (retail, accredited, institutional), and the kind of token.

The model applies all 29 rules in order, classifies each as PASS / FLAG / FAIL, summarises the per-rule findings, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the specific text matched, the rule citation, the suggested rewrite
3. **Stamped read** (if Jukka is in the loop) — 1–3 sentences of judgment beyond the rule engine
4. **Audit-history row** — JSON object suitable for writing to the customer's Notion Audit History database

If the asset is too short to reasonably audit (<50 words and not a banner): note that and ask for more context.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who knows Singapore's rules.

**First ask where the asset will run.** Most countries judge the words. Singapore first judges the place.

| Where it runs | What the guidelines say | Rules |
|---|---|---|
| the firm's own website, app or official accounts | allowed, if the risk is not played down | 4, 6, 8, then B and C |
| public places, press, broadcasting, other people's websites, adverts on social media, public events | should not happen for the general public | 1, 2, 3, 5 |
| influencers, affiliates, joint campaigns | should not happen for the general public | 19, 39, 22 |
| a page for institutions or accredited investors | our reading: outside the guidelines, if it is true | 25, 18 |

**The kinds of basis.** Each rule carries one, and the finding must say it.
- **MAS notice** — binding on licensed and exempt firms (5 rules).
- **MAS guideline** — what MAS expects of them. A guideline is not an offence by itself, but MAS decides on the licence (10 rules).
- **MAS measure, read through others** — a decision or a law that we know only from law firms and from licensed firms' websites (8 rules).
- **Our reading** — no text says it for this case (6 rules).

**Severity.** FAIL only for “MAS notice” and “MAS guideline”. “MAS measure, read through others” and “Our reading” are FLAG at most, with two exceptions that the rules name themselves (a claim that is false: rules 33 and 40). PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads a page from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text from the asset. If the asset has no instance of the trigger, the rule passes (note "rule does not apply").
- **Rewrite suggestions are concrete.** Provide actual text the customer can substitute.
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once what stands behind the point.
- **Never cite a document that is not in the list below.** If a buyer asks “where does it say that?”, the answer is in the Citation line, or it is “nowhere: this is our reading”.
- **Say “should not”, as the guideline does.** Not “banned by law”.
- **A disclaimer does not open a closed place.** “Not financial advice” under an advert in the underground changes nothing.

---

## Which texts stand behind the rules

**There is no “PSN13” that we could find.** Version 1 cited it in 13 lines for the risk warning. The notice is **PSN08**, and it prescribes the text of the warning; the sentences that version 1 offered “verbatim” are not in it. Version 1 also failed every post that names Singapore; the guidelines allow posts on the firm's official accounts. This version corrects both.

- **PS-G02**, Guidelines on Provision of Digital Payment Token Services to the Public, 17 January 2022. Read by us at mas.gov.sg on 14 August 2026.
- **PSN08**, Notice on Disclosures and Communications, last amended with effect from 4 April 2024. Read by us the same day. On 25 December 2026 we compared the warning with the websites of two licensed firms: the same five points, almost word for word.
- **Consumer measures** of 23 November 2023, in force in stages through guidelines since 4 April 2024: no bonus, no credit, no leverage, a test on the risks. Read through law firms. **We have not opened the guidelines.**
- **Decision of 3 July 2023** on lending and staking, the **stablecoin framework** of 15 August 2023 with the **draft law of 1 September 2026**, and the **rules of 30 June 2025** for firms that serve only clients abroad: read through law firms.

The website of MAS answered our reader with an error page on 24 December 2026, and the site of Singapore's laws refuses it. So this pack names no section of an Act. The full list with links and read dates is in `known-texts.csv` in this folder.

**What MAS has acted on.** We could not read MAS's list of actions, so we name none. The one event in our sources is of January 2022: operators took their crypto cash machines out of public places the day after the guidelines (rule 2).

**For counsel, not for this pack:** is the token a security, does an offer need a prospectus, is a text financial advice, how far do the laws reach a firm abroad.

---

## The 29 rules

Rules 1, 3, 4, 7, 8, 11, 12, 17, 19, 30 are the public version (on `northpoint.fi/check/mas`). The numbers 13, 20, 21, 24, 26, 27, 28, 29, 31, 34, 36 belonged to rules of version 1; they are retired and are not used again. Rules 38–40 are new in version 2.

### CATEGORY A — Where a firm may promote its service (rules 1, 2, 3, 4, 5, 6, 23, 25)

#### Rule 1 — No adverts in public places in Singapore
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.1 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “should not promote their DPT services in public areas in Singapore or through any other media directed at the general public in Singapore” (MAS Guidelines PS-G02, 2.1)
- **Severity:** FAIL (a token service is promoted on public transport, at its stations or in another public place)
- **Check:** Underground, buses, bus stops, stations, taxis, posters, screens in shopping centres. The guideline names public transport and its venues as examples, so the list is open. It speaks of the service, not of the wording: no text makes such an advert right.
- **Rewrite pattern:** Take the placement out of the plan. What is left is the firm’s own website, its app and its official accounts (rule 4).

#### Rule 2 — No crypto cash machines in public places
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 3.1 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “may mislead the public to trade in DPTs on impulse” (MAS Guidelines PS-G02, 3.1)
- **Case:** On 18 January 2022, the day after the guidelines, an operator took two machines out of public places (The Straits Times).
- **Severity:** FAIL (the asset leads people to a machine for tokens in a public place in Singapore)
- **Check:** MAS treats the machine itself as promotion, because it makes buying on impulse easy. A map or a list of machines that includes Singapore is enough.
- **Rewrite pattern:** Take Singapore out of the list and write: *"No machines in Singapore."*

#### Rule 3 — No paid adverts online for the public in Singapore
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.1; MAS Guidelines PS-G02, footnote to 2.1 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “broadcast media or periodical publications, third party websites, social media platforms, public events or roadshows” (MAS Guidelines PS-G02, 2.1)
- **Severity:** FAIL (banner, search advert, paid social post or sponsored article for a token service that is directed at the public in Singapore)
- **Check:** Third-party websites and social media platforms stand in the list, newspapers and broadcasting too. A narrower audience does not help: a footnote rules out banners and pop-ups for “a specific consumer segment” as well. Ask for the ad settings; from outside you see only where the advert appeared.
- **Rewrite pattern:** Exclude Singapore in the ad settings and keep a picture of them. For professional clients see rule 25.

#### Rule 4 — Own website, app and official accounts are open, with the risk in view
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.2 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “may promote their services on their own corporate website, mobile applications, or official social media accounts” (MAS Guidelines PS-G02, 2.2)
- **Severity:** PASS (promotion on one of the three places that keeps the risk in view); FAIL (it plays the risk down: rule 8); FLAG (the post stands on an employee’s private account, or is paid to reach more people)
- **Check:** Version 1 of this pack failed every post that names Singapore. That was wrong: the guideline allows promotion on the firm’s own website, in its app and on its official social media accounts. Two limits are our reading: a private account of an employee is not an official one, and money behind a post turns it into an advert on somebody else’s platform (rule 3).
- **Rewrite pattern:** Keep the text on the official account and the prescribed warning one click away at most.

#### Rule 5 — No sponsoring of public events, no roadshows
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.1 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “public events or roadshows” (MAS Guidelines PS-G02, 2.1)
- **Severity:** FAIL (a token service is promoted at an event for the general public); FLAG (trade conference with tickets for everybody)
- **Check:** Sports, concerts, festivals, stands in a shopping centre. The guideline names public events and roadshows. It does not say what a trade conference is; that an event for professionals is different is our reading. Then keep the stand to the company, not to sign-ups.
- **Rewrite pattern:** Company name and professional services only, no sign-up at the stand, no gifts for opening an account.

#### Rule 6 — The listing in the app store stays factual
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Guidelines PS-G02, 2.2
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG
- **Check:** The app itself is one of the three allowed places. Whether the page in Apple’s or Google’s shop counts as the app or as somebody else’s website, the guideline does not say. We test the text as if it were the firm’s own page: no “in seconds”, no prizes, warning in view.
- **Rewrite pattern:** Say what the app does. Put the prescribed warning into the description.

#### Rule 23 — “Not for Singapore” is true in practice
- **Binds:** Firms that say they do not serve Singapore.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Guidelines PS-G02, 1.3
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG
- **Check:** No MAS text that we have read lists the signs of an advert aimed at Singapore. Our own list: prices in Singapore dollars, local payment methods, local places, words or faces, Singapore selected in the ad settings, a sign-up form that takes Singapore numbers, .sg address. If the text says “not for Singapore” and three of these say the opposite, show it.
- **Rewrite pattern:** Close it in all places: ad settings, website, sign-up form, payment methods, contracts with partners.

#### Rule 25 — “For institutions only” is what the page shows
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Guidelines PS-G02, 1.3; MAS Guidelines PS-G02, footnote to 2.1
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG
- **Check:** The guidelines speak of the general public in Singapore. That adverts to institutions are free is our reading; no text we have read says so in words. A footnote also closes the door for adverts to “a specific consumer segment”, so wealthy private persons are not a safe audience. Check: who sees it, what it offers, what the button does.
- **Rewrite pattern:** Name the audience, lead to a form for companies, and take the consumer app out of the same page.

### CATEGORY B — The prescribed risk warning (rules 7, 10)

#### Rule 7 — The prescribed warning, word for word
- **Binds:** Licensed firms (annex A1) and exempt firms (annex A2).
- **Basis:** MAS notice
- **Citation:** Basis: MAS notice, binding on licensed firms · Licensed firms: MAS Notice PSN08, annex A1; MAS Notice PSN08, annex A2 · Seen at: Independent Reserve Singapore, website; StraitsX, risk warnings
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “You should buy DPTs only if you are prepared to accept the risk of losing all of the money you put into such tokens” (MAS Notice PSN08, annex A1)
- **Severity:** FAIL (a licensed firm’s public material has no such warning, or a version in its own words); FLAG (a firm outside Singapore without a warning)
- **Check:** The text is fixed. It has five points: the licence does not mean that you get your money back if the firm fails; MAS does not watch over unregulated services such as futures; do not trade what you do not know; the value may fluctuate greatly and you can lose all; and a word on stablecoins. Look for the point about losing all your money first. Version 1 offered three sentences “verbatim” that are not MAS’s. Two licensed firms print the text on their websites; compare with the annex itself.
- **Rewrite pattern:** Copy annex A1 or A2 from the MAS website. Change only the names. Do not shorten it, do not improve it.

#### Rule 10 — The warning is easy to find and to read
- **Binds:** Licensed and exempt firms.
- **Basis:** MAS notice
- **Citation:** Basis: MAS notice, binding on licensed firms · Licensed firms: MAS Notice PSN08, conditions for the statement
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Severity:** FAIL (covered, hidden or mixed into other text such as the terms); FLAG (small or pale letters; the client sees it only after the first payment)
- **Check:** As we read the notice in August 2026: the statement is published at least once in material open to the public, the client gets it before using the service, nothing covers or hides it, it is not embedded in unrelated text, and it has a reasonable size and typeface. The notice names no number of points or pixels.
- **Rewrite pattern:** A block of its own in the footer or on the start page of the app, in body size, and once more in the sign-up before the first payment.

### CATEGORY C — Claims about gain and risk (rules 8, 11, 9, 40)

#### Rule 8 — Trading is not a game and not a coffee
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.1; MAS Guidelines PS-G02, 2.2 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “should not portray the trading of DPTs in a manner that trivialises the high risks of trading in DPTs” (MAS Guidelines PS-G02, 2.1)
- **Severity:** FAIL (trading in tokens is shown as easy, fun, harmless or for everybody)
- **Check:** “Buy crypto in 60 seconds”, “trading made fun”, “crypto for everyone”, “as easy as buying a coffee”, “no experience needed”, cartoons and badges for trades. The rule holds on the firm’s own website and app too. Also words that shrink the risk: “minor risk”, “manageable risk”.
- **Rewrite pattern:** Say what the service does and what it costs. Leave out how quick and easy it is.

#### Rule 11 — No “guaranteed”, no “risk-free”
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.1; MAS Guidelines PS-G02, 2.2 · Read through: Sidley Austin, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “must not trivialise the risks of trading in DPTs in a manner that is inconsistent with or contradicts the risk disclosures under the PS Act” (MAS Guidelines PS-G02, 2.2)
- **Severity:** FAIL (“guaranteed”, “risk-free”, “you cannot lose”, “principal protected” about tokens); FLAG (“passive income”, “stable returns”, “safe”)
- **Check:** The guideline does not name the word “guaranteed”. It forbids to contradict the prescribed warning, and that warning says that you can lose all your money. “Risk-free” says the opposite.
- **Rewrite pattern:** *"You may earn rewards. They are not guaranteed, and you can lose all the money you put in."*

#### Rule 9 — Gains are shown together with losses
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Guidelines PS-G02, 2.1; MAS Guidelines PS-G02, 2.2
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG
- **Check:** A rate, a price rise or a reward in the headline and the loss only in the footer. No MAS text that we have read asks for the two side by side; we read it out of “not trivialise”.
- **Rewrite pattern:** *"The price rose 40 % this year and fell 60 % the year before. You can lose all the money you put in."*

#### Rule 40 — “Singapore’s no. 1”: a basis and a date
- **Binds:** Everyone.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Notice PSN08, paragraph 18
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG; FAIL if the claim is about the licence and false (rule 30)
- **Check:** “Leading”, “largest”, “most trusted”, “lowest fees”. No MAS text that we have read names such words. A true statement about the licence, such as “first licensed exchange”, needs a date and a source as well.
- **Rewrite pattern:** *"Largest licensed exchange in Singapore by number of clients (source, date)."* Or leave it out.

### CATEGORY D — Bonuses, credit, leverage and access for retail clients (rules 17, 16, 12, 14, 15, 18)

#### Rule 17 — No bonus for retail clients
- **Binds:** Firms regulated in Singapore, for all retail clients wherever they live.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS consumer measures, 23 November 2023 · Read through: Morgan Lewis, November 2023
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the MAS text before you write FAIL): sign-up bonus, referral reward, trading prize, “learn and earn”, free tokens
- **Check:** MAS decided in November 2023 that firms may not offer retail clients an incentive, in money or otherwise. The law firm we read names sign-up, referral and trading rewards and learn-and-earn. It is not part of PS-G02, as version 1 said. The measures cover foreign retail clients of a Singapore firm too.
- **Rewrite pattern:** Take the bonus out for retail clients, also in the system that pays it. For accredited investors see rule 18.

#### Rule 16 — No buying on credit
- **Binds:** Firms regulated in Singapore, for all retail clients.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS consumer measures, 23 November 2023 · Read through: Morgan Lewis, November 2023
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the MAS text before you write FAIL): credit card, instalments or a loan is offered to retail clients
- **Check:** As the law firm describes it: no credit to retail clients for buying or holding tokens, and no payment by credit or charge card issued in Singapore. Cards issued abroad are allowed; version 1 did not say so.
- **Rewrite pattern:** Name bank transfer and debit card. If foreign cards are taken, say so exactly.

#### Rule 12 — No leverage for retail clients
- **Binds:** Firms regulated in Singapore, for all retail clients.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS consumer measures, 23 November 2023 · Read through: Morgan Lewis, November 2023 · Seen at: Independent Reserve Singapore, website
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the MAS text before you write FAIL): margin, futures, perpetuals or “up to 10x” is shown to everybody
- **Check:** As the law firm describes it: no margin trading, futures, options or other derivatives on tokens for retail clients, and no help in getting them elsewhere. One licensed exchange offers leverage only to companies that are accredited investors.
- **Rewrite pattern:** Show the product only after log-in to clients who have been accepted as accredited or institutional.

#### Rule 14 — No “earn”, staking or lending for retail clients
- **Binds:** Firms regulated in Singapore, for all retail clients.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS decision, 3 July 2023 · Read through: Bird & Bird on token services, November 2023
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the MAS text before you write FAIL): yield on tokens is offered to retail clients; for others, a rate without date, source and risk
- **Check:** MAS decided in July 2023 that firms may not lend out or stake the tokens of retail clients; accredited and institutional clients are free. The rule is on the service, so an advert for it to the public is wrong twice.
- **Rewrite pattern:** Take it off the public pages. For professional clients: *"4 % a year on [date], from [source]. The rate changes and you can lose all tokens lent."*

#### Rule 15 — A client takes a test on the risks first
- **Binds:** Firms regulated in Singapore, for retail clients.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS consumer measures, 23 November 2023 · Read through: Morgan Lewis, November 2023 · Seen at: Independent Reserve Singapore, terms
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the MAS text before you write FAIL): “start trading in one minute” although a test comes first
- **Check:** Before the first service the firm must find out whether a retail client knows the risks. A client who fails may try again. One licensed exchange calls it a “Risk Awareness Quiz” and lets nobody trade without it; accredited investors are exempt. An advert that promises trading at once describes something that cannot happen.
- **Rewrite pattern:** *"After sign-up you take a short test on the risks. You can trade when you have passed it."*

#### Rule 18 — “Accredited investors only”: the right sums and a real check
- **Binds:** Firms that use the exemption for accredited investors.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Licensed firms: MAS consumer measures, 23 November 2023 · Read through: Morgan Lewis, November 2023 · Seen at: Independent Reserve Singapore, website
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the law before you write FAIL): wrong sums, or a tick in a box as the only check
- **Check:** As a licensed exchange prints them, for persons: net assets of more than SGD 2 million, or net financial assets of more than SGD 1 million, or an income of at least SGD 300,000 in the past 12 months. For companies: net assets of more than SGD 10 million. A client is retail until he or she asks to be treated as accredited. Tokens count at half their value or SGD 200,000, whichever is lower.
- **Rewrite pattern:** *"For accredited investors under Singapore law. We check your documents before we open the account."*

### CATEGORY E — Other people who promote the service (rules 19, 39, 22)

#### Rule 19 — No influencers and no affiliates for the public in Singapore
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.3 · Read through: Sidley Austin, January 2022; Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “should also not engage third parties, such as social media influencers or third-party websites, to promote their DPT services” (MAS Guidelines PS-G02, 2.3)
- **Severity:** FAIL (somebody is paid, in money or kind, to promote the service to the public in Singapore); FLAG (an open affiliate programme that does not exclude Singapore)
- **Check:** Influencers and third-party websites are named. Affiliates, ambassadors, paid reviews and codes are the same thing under another name (our reading). A label “advert” does not repair it here, as it would in the EU.
- **Rewrite pattern:** End it for Singapore: in the contract, in the ad settings and in the system that pays the commission.

#### Rule 39 — No joint campaign with a partner to win new clients
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 2.3 · Read through: Morgan Lewis, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Words of the rule:** “joint promotional campaigns to solicit new customers” (MAS Guidelines PS-G02, 2.3)
- **Severity:** FAIL (a campaign with a shop, bank, wallet or project that brings the firm new clients from the public in Singapore)
- **Check:** Such campaigns often go by the name “partnership”: a launch with a wallet, a giveaway with a project, a rebate with a card. The guideline names joint campaigns.
- **Rewrite pattern:** Tell existing clients about the cooperation on your own page. No sign-up offer through the partner.

#### Rule 22 — A third party that brings clients shows the warning and names the firm
- **Binds:** Licensed firms and those who bring them clients.
- **Basis:** MAS notice
- **Citation:** Basis: MAS notice, binding on licensed firms · Third parties who bring clients: MAS Notice PSN08, third parties
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Severity:** FAIL (the page of the third party has no prescribed warning, or hides who provides the service); FLAG (contract without these two points)
- **Check:** As we read the notice in August 2026: where somebody else brings clients under an arrangement with the firm, that party must show the prescribed warning and say that the service comes from the licensed firm and not from itself. Rule 19 still holds: to the general public in Singapore it should not happen at all. Our advice for the contract: your approval before each piece, no adverts aimed at Singapore, and a duty to take a piece down when asked.
- **Rewrite pattern:** *"The service is provided by [licensed firm], not by us."* Plus the prescribed warning, word for word.

### CATEGORY F — Licence and authority (rules 30, 35, 37)

#### Rule 30 — MAS gives a licence, not praise
- **Binds:** Licensed firms; others for the truth of the claim.
- **Basis:** MAS notice
- **Citation:** Basis: MAS notice, binding on licensed firms · Licensed firms: MAS Notice PSN08, paragraph 18
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Severity:** FAIL (“MAS-approved”, “endorsed by MAS”, “government-backed”, “checked by MAS”); FLAG (the licence is the main argument)
- **Check:** What a firm says in public about its regulation by MAS must be accurate and may not mislead. “All transactions are screened by MAS” or “safe because MAS regulates us” says something MAS does not do; the prescribed warning says the opposite: a licence does not mean that you get your money back.
- **Rewrite pattern:** *"[Company] holds a Major Payment Institution licence from MAS for digital payment token services, number [PS…]."*

#### Rule 35 — Which company, which licence, which service
- **Binds:** Licensed firms and their groups; firms that wait for a licence.
- **Basis:** MAS notice
- **Citation:** Basis: MAS notice, binding on licensed firms · Licensed firms: MAS Notice PSN08, paragraph 18; MAS Notice PSN08, paragraph 19
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Severity:** FAIL (a licence that the firm does not have; a sister company shown as licensed; services outside the licence shown as covered); FLAG (“regulated in Singapore” with no company and no number)
- **Check:** The notice asks for three things: be accurate, do not overstate what the licence covers, and in a group say clearly which company holds it. An application or an approval in principle is not a licence. Look the company up in the register of MAS; our reader cannot open it, a person can.
- **Rewrite pattern:** *"[Company Pte. Ltd.], a company of the [group] group, holds licence [number]. Other companies of the group are not licensed by MAS."*

#### Rule 37 — No licence, no service
- **Binds:** Firms without a licence that turn to people in Singapore, and firms in Singapore that serve only clients abroad.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Service providers: Digital token service providers, rules from 30 June 2025 · Read through: Reed Smith, June 2025; Reed Smith, October 2024; CNPLaw, August 2025; Sidley Austin, January 2022
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (open the law before you write FAIL): a firm without a Singapore licence offers its service to people in Singapore; or a firm in Singapore serves only clients abroad and names no licence
- **Check:** Two cases. Whoever provides token services in Singapore needs a licence under the Payment Services Act. Since 30 June 2025 a firm in Singapore needs one too if all its clients are abroad, and MAS gives those only in very rare cases. Version 1 said that the Payment Services Act reaches firms abroad; a law firm writes that it applies to services within Singapore. How far it reaches an advert from abroad is a question for counsel.
- **Rewrite pattern:** Name the licence, or take Singapore out in practice (rule 23).

### CATEGORY G — Stablecoins and derivatives (rules 32, 33, 38)

#### Rule 32 — “MAS-regulated stablecoin”: not a label one may take
- **Binds:** Issuers and sellers of stablecoins.
- **Basis:** MAS measure, read through others
- **Citation:** Basis: MAS measure, not read at MAS · Service providers: MAS stablecoin framework, 15 August 2023; MAS consultation on stablecoins, 1 September 2026 · Read through: Bird & Bird on stablecoins, November 2023; Reed Smith, September 2026; Gibson Dunn, September 2026
- **Text seen:** **no.** Do not sell a finding on this rule until somebody has opened the MAS text
- **Severity:** FLAG at most (look up whether the law is in force): the label is used, or a token is called “regulated by MAS”
- **Check:** MAS announced the framework in August 2023. It opened a consultation on the law on 1 September 2026, with answers until 16 October 2026. When we read this, no date for the law was known. Under the draft only the holder of a new licence may use the label; for others it would be an offence. So today the label cannot rest on that law: ask what it rests on. MAS is also considering a limit on the word “stablecoin” in marketing to retail clients for tokens that it does not regulate.
- **Rewrite pattern:** *"[Token] refers to the US dollar and is issued by [company]. It is not regulated by MAS as a stablecoin."*

#### Rule 33 — “1:1 backed” and “always redeemable”: show the proof
- **Binds:** Everyone who markets a stablecoin.
- **Basis:** Our reading
- **Citation:** Basis: our own reading · Nearest text: MAS Notice PSN08, annex A1; MAS stablecoin framework, 15 August 2023 · Read through: Bird & Bird on stablecoins, November 2023
- **Text seen:** there is no text to check: this is our own view
- **Severity:** FLAG; FAIL if the claim is false
- **Check:** No rule in force that we have read sets the proof. Ask for: kind of reserves, who holds them, who checked them and when; who may redeem, at what price, how fast, at what cost. The framework of 2023 plans full reserves and money back at par within five business days; that is a plan until the law is passed. The prescribed warning speaks of tokens “promoted as having a stable value”, so it belongs in stablecoin adverts as well.
- **Rewrite pattern:** *"Reserves on 30 November 2026: [kind], held by [bank], checked by [auditor]: [link]. Redemption at par for account holders within [n] business days."*

#### Rule 38 — Derivatives are not sold as the easier way
- **Binds:** Licensed firms, exempt firms and banks that offer token services in Singapore.
- **Basis:** MAS guideline
- **Citation:** Basis: MAS guideline (what MAS expects, not an offence by itself) · Service providers: MAS Guidelines PS-G02, 4.2; MAS Guidelines PS-G02, 4.3 · Read through: Sidley Austin, January 2022
- **Text seen:** yes, by us at mas.gov.sg on 14 August 2026; not opened again since
- **Severity:** FAIL (futures or other derivatives on tokens are praised as simpler, less regulated or less risky than the tokens; or the licensed firm sells them under its licence as if MAS covered them); FLAG (one menu, one logo and one licence line for both)
- **Check:** Version 1 missed this part of the guidelines. Two points: do not promote derivatives as a convenient, unregulated way round, nor as less risky. And keep them apart: clients may not take them for a service that MAS regulates; they come from a separate company without the payment licence, unless that company is licensed under the securities laws.
- **Rewrite pattern:** Own brand line, own page, own footer: *"Provided by [other company], not licensed by MAS under the Payment Services Act."*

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
=== MAS AUDIT — {asset_id} ===
Asset type: {type}
Submitted: {timestamp UTC}
Jurisdictions: {target list; flag whether SG is in or out of scope}
Licence status: {customer's MAS licence class, if disclosed}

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
{1-3 sentences from Jukka's perspective. What's the headline takeaway? Is this defensible? What single change would have the highest impact? If the asset reaches SG retail, the headline is usually "this cannot ship to SG in current form — here's the cheapest path out."}

AUDIT-HISTORY ROW (JSON):
{
  "asset_id": "...",
  "submitted_at": "...",
  "asset_type": "...",
  "asset_excerpt": "(first 200 chars)",
  "sg_in_scope": true | false,
  "verdict": "ALL CLEAR | ATTENTION | DO NOT SHIP",
  "fail_count": N,
  "flag_count": M,
  "pass_count": K,
  "rules": [{"id": ..., "title": ..., "citation": ..., "status": "pass|flag|fail",
             "message": ..., "evidence": ..., "suggestion": ...}, ...],
  "reviewer": "AI + Jukka stamp",
  "review_url": "https://northpoint.fi/check/mas/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: MAS Marketing Self-Audit Pro v2.0.0 · 29 rules · MIT · northpoint.fi/skills/mas?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"MAS Marketing Self-Audit Pro","version":"2.0.0","rules":29,"license":"MIT","url":"https://northpoint.fi/skills/mas?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all 29 rules and produces the analysis. Jukka reviews and stamps before delivery to the customer. The cases where the AI should explicitly flag for Jukka's attention:

1. **The asset reaches or might reach retail clients in Singapore anywhere else than on the firm's own pages.** Default to human stamp.
2. **A finding rests on a rule whose text we have not seen** (12, 14, 15, 16, 17, 18, 32, 37). Open the MAS text first.
3. **The asset is a token launch** (TGE, ICO, IDO, airdrop). High-stakes, and the question whether the token is a security is for counsel.
4. **The asset claims a MAS licence or exemption.** Jukka looks the firm up in the MAS register.
5. **The asset triggers ≥3 FAILs.** Severity threshold for human review.
6. **The customer is in their first three weeks of using this pack.** Onboarding period — every audit gets human review for calibration.

For all other cases, the AI's output goes to the customer's Notion workspace + email digest within the SLA.

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output must include the standard disclaimer at the top. No lawyer has read this pack.
- **Audit-history rows are evidence.** Every audit, regardless of outcome, is logged in the customer's Notion Audit History database, with the version of this pack.
- **A rule changes only with a text in hand.** Before a citation goes in, the text is opened, the place noted, and a row added to `known-texts.csv`. A test on our side stops a citation that is not on the list. MAS writes in PS-G02 that it may update the guidelines: read the texts again every three months.
- **Singapore is not the EU.** A label “advert” or a risk warning does not repair an advert in a closed place.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
