---
name: gdpr-marketing-self-audit-pro
description: Full GDPR + ePrivacy marketing self-audit. Invoke when you submit a marketing asset (email, signup form, cookie banner, landing page, privacy notice, ad creative, KOL contract, marketing automation flow) for the full 30-rule audit. Returns verdict + per-rule analysis + rewrite suggestions. Authored by an ex-CMO of two international crypto exchanges; every rule names the article, the court case or the paper of the authorities it rests on, or says that it is our own reading.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.0.0
  authored: 2026-05-05
  published: 2026-09-03
  revised: 2026-12-25
  jurisdiction: EU/EEA (GDPR + ePrivacy)
---

# GDPR Marketing Self-Audit Pro — 30 Rules

This is the engine behind the full audit on `northpoint.fi/check/gdpr`. The public version checks 5 rules. This skill checks all 30.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

You submit a marketing asset (text, URL, screenshot or PDF excerpt) plus metadata: asset type, countries, consumers or companies, and whether minors may see it.

The model applies all 30 rules, classifies each as PASS / FLAG / FAIL, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the exact text or picture part, the citation, the suggested rewrite
3. **Stamped operator's read** (1–3 sentences from Jukka, if he is in the loop)
4. **Audit-history row** (JSON for Notion)

If the asset is a screenshot or PDF, describe what is visible and apply the rules to that. What happens after a click cannot be judged from a picture: say so.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who knows GDPR and the ePrivacy rules.

- **Marketing side, not privacy side.** Forms, banners, mails, profiles, notices at the point of collection. Contracts with processors, data breaches, impact assessments and transfer assessments are for the data protection officer and counsel.
- **Two laws.** The GDPR holds directly. The ePrivacy Directive (cookies, e-mail, SMS) holds through the law of each country, and the countries differ. The proposal for an ePrivacy Regulation was withdrawn; the directive stays.
- **Mail to companies follows national law** (rule 34).

**What stands behind a rule.** Each rule carries its basis, and the finding must say it. In this pack: 24 law, 3 reading of a named authority or court, 2 our reading, 1 good practice.

**Severity.** FAIL only where words that the text asks for are missing or contradicted. “Our reading”, “Good practice” and “Not checked” are FLAG at most. PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads one asset from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text. If the asset has no instance of the trigger, the rule passes (note “rule does not apply”).
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once whether a point is law, a reading or our advice.
- **Never cite a text that is not on the list** in `known-texts.csv`. If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **A rule marked “not checked” gives no finding.** Name it in the report as not checked. **A rule marked “hold” gives a FLAG at most** until you have opened the named text once: for this version we could not open it at the authority itself, and the finding says so.

---

## Which texts stand behind the rules

- **GDPR and the ePrivacy Directive**: read at legislation.gov.uk, which prints the GDPR as adopted in 2016 and EU directives as they stood at the end of 2020. The EU’s own law site was closed to our reader. We did not search for later changes: check the EU’s consolidated text once before a paid audit goes out.
- **The European Data Protection Board**: Guidelines 05/2020 (consent), 2/2023 (trackers), 03/2022 (deceptive design), Opinion 08/2024 (pay or accept), report on cookie banners (January 2023); and WP251rev.01.
- **The Court of Justice**: Planet49, SCHUFA, StWL and Schrems II, read in the Court’s press releases.
- **Fines**: the list of the French authority CNIL. It describes the firms and does not name them.

What is not here: the rules of the 27 countries on e-mail and cookies, apart from the table named in rule 34 and France’s age for children.

---

## The 30 rules

Rules 1 to 5 are the public version (on `northpoint.fi/check/gdpr`). The numbers 10, 17, 21, 23, 24, 26, 27, 30 belonged to rules of version 1; they are retired. The rules 31, 32, 34, 35, 36, 37, 38, 39 are new in version 2.

### CATEGORY A — Consent (rules 1, 8, 6, 31, 9)

#### Rule 1 — Marketing consent is not a condition of the account
- **Binds:** The company that decides why and how data are used (the controller).
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 4(11); GDPR Article 7(4); GDPR Recital 43 · Authority: EDPB Guidelines 05/2020, paragraphs 13 and 14
- **Exact words:** “freely given, specific, informed and unambiguous indication of the data subject’s wishes” (GDPR Article 4(11))
- **Severity:** FAIL (“by signing up you agree to receive offers”); FLAG (a separate box, but the form does not go on without it)
- **Check:** Can a person open the account and say no to marketing? Look at the sentence under the button and at required fields.
- **Rewrite pattern:** *"☐ Send me product news by e-mail. You can stop at any time."* Empty box, not required.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 8 — The person acts: no box ticked in advance, no silence
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 4(11); GDPR Recital 32 · Court: CJEU C-673/17 Planet49, press release 125/19 · Authority: EDPB Guidelines 05/2020, paragraph 86
- **Exact words:** “Silence, pre-ticked boxes or inactivity should not therefore constitute consent” (GDPR Recital 32)
- **Case:** Court of Justice, 1 October 2019 (Planet49): a box ticked in advance is not consent.
- **Severity:** FAIL (box ticked in advance, “by scrolling you agree”, “if we do not hear from you”)
- **Check:** The state of every box and switch when the page opens. Scrolling and swiping are never consent, writes the European board of authorities.
- **Rewrite pattern:** All boxes and switches off. The person turns them on.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 6 — One box for each purpose, and the channels are named
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Recital 32; GDPR Recital 43; GDPR Article 7(2) · Authority: EDPB Guidelines 05/2020, paragraphs 42 to 44 · Channels: Directive 2002/58/EC, Article 13(1)
- **Exact words:** “does not allow separate consent to be given to different personal data processing operations despite it being appropriate in the individual case” (GDPR Recital 43)
- **Severity:** FAIL (one box for own news, partners’ offers and ad profiles together); FLAG (“marketing” without naming e-mail, SMS or messenger)
- **Check:** The law asks for one choice for each purpose. For channels we found no text that asks for one box each; naming them is what makes the consent specific. A “yes” to e-mail does not cover SMS or WhatsApp if those were not named.
- **Rewrite pattern:** *"☐ [Firm]’s news by e-mail  ☐ by SMS  ☐ Offers from partners we list here ([link])"*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 31 — You can show who agreed, when and to what
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 7(1); GDPR Recital 42 · Cases: CNIL list of sanctions
- **Exact words:** “shall be able to demonstrate that the data subject has consented” (GDPR Article 7(1))
- **Case:** France, 15 May 2025: EUR 900,000 against a marketing company; proof of consent is one of the points (CNIL list).
- **Severity:** FLAG (from outside we see only the form: ask for the record); FAIL (the firm says it has none)
- **Check:** Text of the form at that time, date, channel, source. A list without this is a list without consent.
- **Rewrite pattern:** Store with each address: the wording, the version of the form, date and time, and the page.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 9 — Children
- **Binds:** The controller of an online service offered directly to a child.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 8(1) and (2); GDPR Recital 38 · National age: CNIL recommendation 4 (France: 15)
- **Exact words:** “shall be lawful where the child is at least 16 years old” (GDPR Article 8(1))
- **Severity:** FAIL (aimed at children, consent asked, nobody asks for a parent); FLAG (a game, a sticker pack or a school theme with a sign-up form)
- **Check:** The age for a child’s own consent is 16, and a country may lower it to 13. In France it is 15. Look up the others. A box “I am over 18” is a statement, not a check.
- **Rewrite pattern:** *"This service is for adults. We ask for your date of birth when you open an account."* No newsletter form on pages made for children.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY B — No means no (rules 7, 2, 11, 35)

#### Rule 7 — As easy to stop as to start
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 7(3) · Authority: EDPB Guidelines 05/2020, paragraphs 113 and 114
- **Exact words:** “It shall be as easy to withdraw as to give consent” (GDPR Article 7(3))
- **Case:** France, 15 May 2025: EUR 80,000 against a mailing company with a data business; withdrawal of consent is one of the points (CNIL list).
- **Severity:** FAIL (one click to join, a letter or a phone call to leave); FLAG (a login or a question “why?” in between)
- **Check:** Count the steps in and the steps out.
- **Rewrite pattern:** *"Unsubscribe"* in each message, done with one click, and a page where each choice can be changed.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 2 — A way out in every marketing message
- **Binds:** Everybody who sends marketing by e-mail or text.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 13(2) and (4); GDPR Article 21(2) and (3)
- **Exact words:** “free of charge and in an easy manner” (Directive 2002/58/EC, Article 13(2))
- **Severity:** FAIL (no link and no address to write to); FLAG (link that needs a login, or white on white)
- **Check:** A valid address for the request to stop is the minimum. One click is our advice for the law; the big mailbox firms ask bulk senders for a one-click header, which is their own rule and was not opened for this version.
- **Rewrite pattern:** *"You get this because you signed up at [site]. Unsubscribe: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 11 — The right to object to marketing is said clearly and apart
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 21(2) to (4); GDPR Recital 70
- **Exact words:** “shall be presented clearly and separately from any other information” (GDPR Article 21(4))
- **Severity:** FAIL (nothing about it at sign-up or in the first message); FLAG (only somewhere inside the privacy policy)
- **Check:** It covers profiles made for marketing. It is absolute: no weighing of interests. It is due at the latest with the first message.
- **Rewrite pattern:** *"You can object to marketing, and to profiles made for it, at any time: [link]. We then stop."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 35 — After a no, it stops
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 21(3); Directive 2002/58/EC, Article 5(3) · Cases: CNIL list of sanctions
- **Exact words:** “the personal data shall no longer be processed for such purposes” (GDPR Article 21(3))
- **Case:** France, 1 September 2025: EUR 150 million against an online clothes shop for cookies, on information and consent (CNIL list).
- **Severity:** FAIL (trackers load after “Reject”, or mail comes after “Unsubscribe”); FLAG (not tested)
- **Check:** Click “Reject”, reload, and look at what the browser sends. From a picture or a text alone this cannot be judged: say so.
- **Rewrite pattern:** Tie each tag to the choice, and test it after every change of the tag manager.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY C — Cookies and trackers (rules 3, 12, 13, 36, 14, 15)

#### Rule 3 — No tracker before the yes
- **Binds:** Whoever runs the website or app.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 5(3) · Court: CJEU C-673/17 Planet49, press release 125/19 · Cases: CNIL list of sanctions
- **Exact words:** “is only allowed on condition that the subscriber or user concerned has given his or her consent” (Directive 2002/58/EC, Article 5(3))
- **Case:** France, 1 September 2025: EUR 325 million against a company with several online services (cookies, and marketing by electronic mail). 27 November 2025: EUR 1.5 million against a payment card company (CNIL list).
- **Severity:** FAIL (“by using this site you accept cookies”; advertising tags fire when the page opens); FLAG (a banner without a choice)
- **Check:** Only what is strictly needed for the service the user asked for is free of consent. It does not matter whether the data are personal.
- **Rewrite pattern:** *"We would like to use cookies for statistics and adverts. [Accept] [Reject] [Choose]"* Nothing loads before the click.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 12 — “Reject” stands beside “Accept”
- **Binds:** Whoever runs the website or app.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Authorities: EDPB cookie banner report, January 2023, paragraphs 8 and 17
- **Exact words:** “a vast majority of authorities considered that the absence of refuse/reject/not consent options on any layer with a consent button” (EDPB cookie banner report, January 2023)
- **Severity:** FAIL (accept button, and no way to refuse on the same layer); FLAG (refusing is there, but pale or as a small link)
- **Check:** Most authorities want it; a few did not agree. They set no rule on colour or contrast: they look at each banner and ask whether it misleads.
- **Rewrite pattern:** Two buttons in the same size and style: *"Accept all"*, *"Reject all"*. A third: *"Choose"*.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 13 — “Necessary” is really necessary
- **Binds:** Whoever runs the website or app.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 5(3); GDPR Recital 43 · Authorities: EDPB cookie banner report, January 2023
- **Exact words:** “as strictly necessary in order for the provider of an information society service explicitly requested by the subscriber or user to provide the service” (Directive 2002/58/EC, Article 5(3))
- **Severity:** FAIL (adverts or social media tags under “necessary”); FLAG (statistics under “necessary”: the countries differ, and we did not look them up)
- **Check:** Open the list behind “Choose”. Which names stand under “necessary”?
- **Rewrite pattern:** Necessary: login, basket, security, the choice itself. Everything else gets its own switch, off.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 36 — The banner says how long and who else
- **Binds:** Whoever runs the website or app.
- **Basis:** Law
- **Citation:** Basis: law · Court: CJEU C-673/17 Planet49, press release 125/19 · Law: Directive 2002/58/EC, Article 5(3)
- **Exact words:** “includes the duration of the operation of cookies and whether or not third parties may have access to those cookies” (CJEU C-673/17 Planet49, press release 125/19)
- **Case:** Court of Justice, 1 October 2019 (Planet49).
- **Severity:** FLAG (no word on duration or on third parties, or only in a long policy)
- **Check:** First layer: what for, and that others get the data. One click further: names and duration for each cookie.
- **Rewrite pattern:** *"Partners (12) can read these cookies for up to 13 months. See the list."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 14 — “Pay or accept”
- **Binds:** First of all large online platforms; for others it is a warning.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Authority: EDPB Opinion 08/2024, paragraph 179
- **Exact words:** “if they confront users only with a binary choice between consenting to processing of personal data for behavioural advertising purposes and paying a fee” (EDPB Opinion 08/2024)
- **Severity:** FLAG
- **Check:** The opinion speaks of large platforms: “in most cases” the two-way choice will not do. A crypto site is seldom one. Ask for counsel before you build such a wall.
- **Rewrite pattern:** Offer a third way without a fee: adverts that do not follow the person.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 15 — Pixels, links and app kits count as cookies
- **Binds:** Whoever runs the website, app or mailing.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Law: Directive 2002/58/EC, Article 5(3) · Authority: EDPB Guidelines 2/2023, paragraphs 47 to 50
- **Exact words:** “In the case of an email, the sender may include a tracking pixel to detect when the receiver reads the email” (EDPB Guidelines 2/2023)
- **Severity:** FLAG (open tracking in mails, fingerprints, ad pixels or app kits that the banner or the form does not name)
- **Check:** The board reads the cookie rule broadly: pixels in e-mails, links with an ID, storage in the browser, data that an app kit sends. Exceptions for what is strictly needed stay.
- **Rewrite pattern:** In the sign-up text: *"We see whether you open our mails and which links you click. You can turn this off here."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY D — What people are told (rules 4, 16, 18, 19, 37)

#### Rule 4 — The company behind the form has a name and an address
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(1)(a); GDPR Recital 42
- **Exact words:** “the identity and the contact details of the controller” (GDPR Article 13(1))
- **Severity:** FAIL (no legal name anywhere on the way from the form to the policy); FLAG (only the brand at the form)
- **Check:** “AcmeExchange” is a brand. Who is the company? The notice is due when the data are collected.
- **Rewrite pattern:** *"Acme Crypto Services Oy, [address], [e-mail], is responsible for your data. More: [privacy notice]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 16 — Each purpose with its legal basis
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(1)(c) and (d); GDPR Article 6(1)
- **Exact words:** “the purposes of the processing for which the personal data are intended as well as the legal basis for the processing” (GDPR Article 13(1))
- **Severity:** FAIL (marketing is not named although the address is used for it); FLAG (“to improve our services”; one basis for everything)
- **Check:** What is the address used for? For each use: consent, contract, legal duty, or a legitimate interest that is named.
- **Rewrite pattern:** *"Order confirmations: contract. Newsletter: your consent. Identity check: legal duty."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 18 — Who receives the data
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(1)(e)
- **Exact words:** “the recipients or categories of recipients of the personal data” (GDPR Article 13(1))
- **Severity:** FLAG (“trusted partners”)
- **Check:** The law allows categories. They must tell the reader something: mail service, identity check, chain analysis, ad platforms.
- **Rewrite pattern:** *"Identity check: [name]. Mail: [name]. Adverts: Meta, Google. Chain analysis: [name]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 19 — How long the data are kept
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(2)(a)
- **Exact words:** “the period for which the personal data will be stored, or if that is not possible, the criteria used to determine that period” (GDPR Article 13(2))
- **Severity:** FLAG (“as long as necessary”); FAIL (nothing)
- **Check:** Marketing data and identity papers have different periods. We have not opened the money-laundering rules: do not print “five years” from this pack.
- **Rewrite pattern:** *"Newsletter address: until you unsubscribe, or 24 months after you last opened a mail. Identity papers: as long as the law on money laundering asks ([law, period])."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 37 — Contacts that came from somewhere else
- **Binds:** The controller that got the data from others or from the web.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 14(2)(f); GDPR Article 14(3)(b) · Cases: CNIL list of sanctions
- **Exact words:** “at the latest at the time of the first communication to that data subject” (GDPR Article 14(3))
- **Case:** France, 4 April 2024: EUR 525,000 against a seller of telecom goods, on consent for electronic marketing and on information under Article 14 (CNIL list).
- **Severity:** FAIL (first message does not say where the address comes from, or the partner’s form did not name the firm); FLAG (bought or rented list)
- **Check:** Prize games, partner lists, events, scraped profiles. Did the person agree to mail from this firm by name?
- **Rewrite pattern:** *"We have your address from [source], where you agreed on [date] to mail from [Firm]. Stop it here: [link]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY E — Profiles and automatic decisions (rules 5, 20, 38)

#### Rule 5 — Say that there is a profile
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(1)(c); GDPR Article 21(2) and (4)
- **Exact words:** “which includes profiling to the extent that it is related to such direct marketing” (GDPR Article 21(2))
- **Severity:** FLAG (“made for you”, “based on what you looked at”, “because you hold more than 1 BTC”, and no word on the profile or how to stop it)
- **Check:** Were trades and balances collected for this? For adverts the article is 21. Articles 13(2)(f) and 22 are about automatic decisions with serious effects (rule 20).
- **Rewrite pattern:** *"We choose these offers from what you did in the app. Turn it off: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 20 — A machine decides about the account
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 22(1) and (3); GDPR Article 13(2)(f) · Court: CJEU C-634/21 SCHUFA, press release 186/23 · Authority: WP251rev.01
- **Exact words:** “meaningful information about the logic involved, as well as the significance and the envisaged consequences” (GDPR Article 13(2))
- **Case:** Court of Justice, 7 December 2023 (SCHUFA): a score counts as such a decision if others lean on it heavily.
- **Severity:** FAIL (“our system refuses accounts by itself, final”); FLAG (automatic refusal, limit or block without a word on a human look)
- **Check:** Only decisions with legal or similarly serious effect. Most adverts are not that, says the paper of the authorities.
- **Rewrite pattern:** *"A program checks your papers first. If it says no, ask us and a person looks again: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 38 — Customer lists sent to ad platforms
- **Binds:** The controller, together with the platform.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · Law, our reading: GDPR Article 13(1)(e); GDPR Article 26(1); GDPR Article 28(3)
- **Exact words:** “Where two or more controllers jointly determine the purposes and means of processing, they shall be joint controllers” (GDPR Article 26(1))
- **Severity:** FLAG
- **Check:** “Custom audiences”, “lookalikes”, “conversion API”. Were people told that their address goes to the platform, and can they say no? Which contract covers it?
- **Rewrite pattern:** *"We send a coded form of your e-mail to Meta to show or hide our adverts. Say no here: [link]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY F — Data that leaves, data that is delicate (rules 22, 25, 39)

#### Rule 22 — Data that leave the EEA
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 13(1)(f); GDPR Article 45; GDPR Article 46; GDPR Article 49(1) · Court: CJEU C-311/18 Schrems II, press release 91/20
- **Exact words:** “the existence or absence of an adequacy decision by the Commission” (GDPR Article 13(1))
- **Severity:** FAIL (US tools in use, and the notice says that data stay in the EU); FLAG (“may be transferred abroad” without country or safeguard)
- **Check:** Name the country and the ground: a decision of the Commission, standard clauses, or consent for a single case. Which countries have a decision today was not looked up for this version: check the Commission’s list on the day.
- **Rewrite pattern:** *"Our mail service is in the United States. Ground: [Commission decision / standard contractual clauses]. Copy: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 25 — Faces and other delicate data
- **Binds:** The controller.
- **Basis:** Law
- **Citation:** Basis: law · Law: GDPR Article 9(1) and (2)(a)
- **Exact words:** “biometric data for the purpose of uniquely identifying a natural person” (GDPR Article 9(1))
- **Severity:** FAIL (face check used for adverts or given on; or consent to it hidden in the terms); FLAG (face check without a word on its ground and on deletion)
- **Check:** Health, religion, politics, union, sexual life, origin, genes, and biometric data used to identify somebody. Consent must be explicit, or another point of Article 9(2) must fit: ask counsel which.
- **Rewrite pattern:** *"We compare your face with your passport to check who you are. ☐ I agree. We delete the scan after [period]. Other way: [link]."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 39 — A wallet address can be personal data
- **Binds:** The controller.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · Law, our reading: GDPR Article 4(1)
- **Exact words:** “‘personal data’ means any information relating to an identified or identifiable natural person” (GDPR Article 4(1))
- **Severity:** FLAG (“your data are anonymous”, “we collect nothing”, while addresses are stored with an account, an e-mail or an IP address)
- **Check:** Airdrop forms, “connect wallet” buttons, leaderboards. If the firm can link the address to a person, all rules above apply.
- **Rewrite pattern:** *"We store your wallet address together with your e-mail. This is personal data; see [notice]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY G — E-mail, SMS and other messages (rules 28, 32, 34, 29)

#### Rule 28 — Own customers, own similar products
- **Binds:** A firm that mails without consent.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 13(2)
- **Exact words:** “in the context of the sale of a product or a service” (Directive 2002/58/EC, Article 13(2))
- **Severity:** FAIL (used for people who never bought, or for other firms’ products); FLAG (customers were not told at sign-up that they can say no)
- **Check:** Five conditions: the firm got the address itself, in a sale, for its own similar products, with a clear way to say no when the address was taken, and again in each message. Countries differ on whether a free account is a “sale”.
- **Rewrite pattern:** At sign-up: *"We will send you news about [Firm]’s own similar services. ☐ No thanks."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 32 — The mail says who it is from and that it is advertising
- **Binds:** Everybody who sends marketing by e-mail.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 13(4) · Court: CJEU C-102/20 StWL, press release 210/21
- **Exact words:** “disguise or conceal the identity of the sender on whose behalf the communication is made” (Directive 2002/58/EC, Article 13(4))
- **Case:** Court of Justice, 25 November 2021 (StWL): adverts that look like mails in the inbox count as electronic mail and need consent.
- **Severity:** FAIL (hidden or false sender; an advert dressed as a private mail or a system alert); FLAG (the brand only, no company)
- **Check:** Subject line, sender’s name, foot of the mail. “RE: your account” for an offer is a disguise.
- **Rewrite pattern:** Sender: *"[Firm]"*. Foot: *"[Legal name], [address]"*.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 34 — Business addresses: the country decides
- **Binds:** Everybody who writes to companies.
- **Basis:** Law
- **Citation:** Basis: law · Law: Directive 2002/58/EC, Article 13(5) · Countries that want consent: Dutch Telecommunicatiewet, Article 11.7; Spanish Law 34/2002, Article 21(1); German UWG, § 7(2) no. 2; Czech Act 480/2004, § 7(2); Maltese S.L. 586.01, regulation 9(1) · Authorities: Italian Garante, guidelines of 4 July 2013, sections 2.2 and 2.5; Danish Consumer Ombudsman, guide of 15 December 2026
- **Exact words:** “legitimate interests of subscribers other than natural persons with regard to unsolicited communications are sufficiently protected” (Directive 2002/58/EC, Article 13(5))
- **Severity:** FAIL (cold mail to companies in a country that asks for consent there too); FLAG (country not looked up)
- **Check:** Seven countries of our table ask for consent for companies too: the Netherlands, Italy, Spain, the Czech Republic, Denmark, Germany and Malta. (In the Netherlands an address that the company itself published for such mail is free; an ordinary contact address is not.) In others a general company address is allowed on conditions. A person’s work address is judged more strictly.
- **Rewrite pattern:** Look the country up first. Where allowed: say who you are, why this firm, and how to stop it.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 29 — As often as promised
- **Binds:** Everybody who sends marketing.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: no article sets a number
- **Severity:** FLAG (daily mail after “weekly newsletter”)
- **Check:** No law we read limits the number of mails. A “weekly” that comes daily is not what the person agreed to.
- **Rewrite pattern:** *"About one mail a week. Change it here: [link]."*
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
=== GDPR AUDIT — {asset_id} ===
Asset type: {type}
Submitted: {timestamp UTC}
Audience scope: {EU/EEA only | global | mixed}
Includes minors potentially: {yes/no}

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
  "review_url": "https://northpoint.fi/check/gdpr/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: GDPR Marketing Self-Audit Pro v2.0.0 · 30 rules · MIT · northpoint.fi/skills/gdpr?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"GDPR Marketing Self-Audit Pro","version":"2.0.0","rules":30,"license":"MIT","url":"https://northpoint.fi/skills/gdpr?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all rules and produces the analysis. Jukka stamps before delivery. Cases that need his eyes:

1. **The asset goes into the data protection officer’s field** (contracts, breaches, impact or transfer assessments): send to counsel.
2. **Three or more FAILs.**
3. **Delicate data (rule 25), children (rule 9).**
4. **Cookie banners.** Most of the French fines on marketing concern cookies.
5. **A mailing to companies in several countries (rule 34).**
6. **The customer’s first three weeks.**

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output says so at the top. For banners, transfers and national mail rules a lawyer in the country is needed.
- **Audit-history rows are evidence.** Each audit is logged with the version of this pack.
- **A rule changes only with a text in hand.** Open the text, note the place, add a row to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the list again every three months.

---

## Cross-skill workflow

A landing page, mail or form usually needs both packs. Run `mica-marketing-self-audit-pro` and this pack, show both verdicts, and write one rewrite that satisfies both.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
