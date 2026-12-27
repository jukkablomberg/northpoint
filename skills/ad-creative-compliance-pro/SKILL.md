---
name: ad-creative-compliance-pro
description: Full ad-creative compliance audit. Invoke when you submit a crypto ad creative — uploaded image (banner, social-ad, video frame, app store screenshot) OR URL of a published ad — for the full 32-rule audit. Returns verdict + per-rule analysis + rewrite suggestions. Covers what law, authorities, advertising codes, ad platforms and app stores say about the picture. Authored by an ex-CMO of two international crypto exchanges; every rule names the text it rests on, or says that it is our own advice or was not checked.
license: MIT
metadata:
  source: https://northpoint.fi
  author: Jukka Blomberg
  version: 2.1.0
  authored: 2026-05-21
  published: 2026-09-03
  revised: 2026-12-28
---

# Ad Creative Compliance Pro — 32 Rules

This is the engine behind the full creative audit on `northpoint.fi/check/ad-creative`. It looks at the picture: the warning, its size and place, labels, timers, faces, charts, screens. The text packs (MiCA, FCA, MAS, VARA, US) look at the words.

**Before you start:** if `.agents/crypto-company.md` exists, read it first and take jurisdictions, licences and token status from it — do not re-ask what it answers. If it is absent, suggest running `crypto-company-context` once, then continue.

---

## How to invoke this skill

Submit one of:

- **Mode A — Image input.** PNG, JPG or WEBP of the creative: banner, social ad, video frame, app store screenshot, post, poster, mail.
- **Mode B — URL input.** Link of a published ad, a store listing, or the page behind the ad. Read only what the page shows without signing in.

Optional metadata: format, countries, platform, launch date, product, who speaks.

The model applies all 32 rules, classifies each as PASS / FLAG / FAIL, and produces:

1. **Verdict line** — `X FAIL · Y FLAG · Z PASS · {ALL CLEAR | ATTENTION | DO NOT SHIP}`
2. **Per-rule analysis** — for each FAIL/FLAG: the exact text or picture part, the citation, the suggested rewrite
3. **Stamped operator's read** (1–3 sentences from Jukka, if he is in the loop)
4. **Audit-history row** (JSON for Notion)

If the picture is too small to read, say so, ask for a larger one, and audit what can be read.

---

## System-prompt instructions

When invoked, the model takes the role of a senior crypto-marketing operator who has put many ads through review.

- **Read the image first.** Two or three sentences: format, main elements, headline, button, where the warning stands, where the brand stands.
- **Say where.** “Lower right corner, about 9 px, grey on white.”
- **Which country?** The UK prescribes words (rule 33). The EU does not (rule 1). For Dubai and Singapore run those packs as well.
- **A picture does not show everything.** Whether a timer is false, a customer real or a permission given cannot be seen: FLAG and ask.
- **Platform rules are company rules.** They decide whether the ad runs. They change often: the read date is in the citation; read the page again on the day.
- **Rewrites are concrete.** Words to use, size, place.

**What stands behind a rule.** Each rule carries its basis, and the finding must say it. In this pack: 12 law, 2 rule of the FCA, 4 reading of a named authority or court, 7 rule of a platform, 1 advertising code, 2 our reading, 3 good practice, 1 not checked.

**Severity.** FAIL only where words that the text asks for are missing or contradicted. “Our reading”, “Good practice” and “Not checked” are FLAG at most. PASS includes “rule does not apply”.

- **Never say “breach” or “illegal”.** The audit reads one asset from outside on one day. Write “the page does not show …”.
- **Specific over general.** Quote the exact text. If the asset has no instance of the trigger, the rule passes (note “rule does not apply”).
- **Copy the Citation line as it stands.** It opens with the basis, so the buyer sees at once whether a point is law, a reading or our advice.
- **Never cite a text that is not on the list** in `known-texts.csv` (in this folder). If a buyer asks “which guideline is that?”, the answer is in the Citation line, or it is “none: this is our advice”.
- **A rule marked “not checked” gives no finding.** Name it in the report as not checked. **A rule marked “hold” gives a FLAG at most** until you have opened the named text once: for this version we have not read it at the authority itself, and the finding says so. Where only a part of a rule is on hold, the rest is judged as its Severity line says.

---

## Which texts stand behind the rules

- **EU**: MiCA Article 66; Directive 2005/29/EC with the changes of 2019; the reports of the Dutch and the Finnish authority of 2026. There are no ESMA guidelines on crypto marketing that we could find; version 1 named them seven times.
- **UK**: the act of 2024 on consumers, the Financial Promotion Order, the FCA’s warning and its ban on incentives, both read in the FCA’s Handbook on 26 December 2026, the advertising code and two rulings of the ASA.
- **US**: the FTC’s rule on reviews and its endorsement guides.
- **Platforms**, each read on 24 or 25 December 2026: Google Ads, Meta, TikTok, YouTube, Apple, Google Play. **Not read: X, LinkedIn, Reddit** (rule 19).
- **WCAG 2.2**: a web standard, used as a measure.

---

## The 32 rules

Rules 1, 5, 8, 9, 13, 17, 20, 26, 29 and 33 are the public version (on `northpoint.fi/check/ad-creative`). The numbers 4, 7, 16, 21, 22, 31 belonged to rules of version 1; they are retired. The rules 33, 34, 35, 36, 37, 38 are new in version 2.

### CATEGORY A — The warning in the picture (rules 1, 2, 3, 33)

#### Rule 1 — The warning stands in the ad itself
- **Binds:** Licensed crypto firms in the EU; everybody who promotes crypto in the UK.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU law: MiCA Article 66(3) · EU authorities: AFM report, April 2026, page 8; FIN-FSA review, May 2026, page 8 · UK: COBS 4.12A.11R(1)(d); Burges Salmon, 17 July 2023
- **Exact words:** “shall warn clients of the risks associated with transactions in crypto-assets” (MiCA Article 66)
- **Severity:** FAIL (UK: the prescribed words are not in the ad. EU: a benefit is shown and no risk is named in the ad nor on the page it opens); FLAG (EU: “risk” without saying that money can be lost; the warning stands only behind the click, MiCA pack, rule 36)
- **Check:** Which country? UK: rule 33. EU: no fixed words, but the loss must be named. Dubai and Singapore have own words: run those packs. Can the warning be read at the size at which the ad is shown?
- **Rewrite pattern:** EU: *"Crypto can lose all its value. You can lose the money you put in."* In the frame, not in the caption.
- **Checked:** read on 24 or 25 December 2026; COBS 4.12A.11R(1)(d) read in the FCA’s Handbook on 26 December 2026.

#### Rule 2 — Size and place of the warning
- **Binds:** Licensed crypto firms in the EU; everybody who promotes crypto in the UK.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · Law: MiCA Article 66(2) · Authority: AFM report, April 2026, pages 8 and 9 · Numbers: our advice
- **Exact words:** “information that is fair, clear and not misleading, including in marketing communications” (MiCA Article 66)
- **Severity:** FAIL (cut off, covered or unreadable at the size shown: then there is no warning, rule 1); FLAG (smaller than the other running text; at the edge; far from the claim)
- **Check:** The Dutch authority wants letters at least as large as the text around them, and a colour that stands out. We know of no rule that gives a ratio or a number of pixels.
- **Rewrite pattern:** Same letter size as the running text, in the block of the claim or in a bar right below.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 3 — Contrast
- **Binds:** Everybody who makes the ad.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: WCAG 2.2, success criterion 1.4.3 · UK guidance: COBS 4.12A.37G
- **Severity:** FLAG (below 4.5:1; below 3:1 for large letters)
- **Check:** WCAG is a standard for web pages, not a law on banners. It is a good measure. On a photo, test the lightest and the darkest spot behind the words.
- **Rewrite pattern:** White letters on a dark bar.
- **Checked:** read on 24 or 25 December 2026; COBS 4.12A.37G read in the FCA’s Handbook on 26 December 2026.

#### Rule 33 — UK: the prescribed words, none missing
- **Binds:** Everybody who promotes crypto in the UK.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · FCA rule: COBS 4.12A.11R(1)(d) · Short form and link: COBS 4.12A.11R(2) and (3)
- **Exact words:** “Don’t invest unless you’re prepared to lose all the money you invest. This is a high-risk investment and you should not expect to be protected if something goes wrong.” (COBS 4.12A.11R(1)(d))
- **Severity:** FAIL (no warning, or other words); FLAG (only the short form, and we cannot see that a character limit forced it)
- **Check:** Read letter by letter. The short form is *Don’t invest unless you’re prepared to lose all the money you invest.* It is only for a place where the character limit of a third-party marketing provider is too small for the full warning. “Capital at risk” is not it.
- **Rewrite pattern:** *"Don’t invest unless you’re prepared to lose all the money you invest. This is a high-risk investment and you should not expect to be protected if something goes wrong. Take 2 mins to learn more."*
- **Checked:** read in the FCA’s Handbook on 26 December 2026, except the case of a medium that allows no link. Hold this part at FLAG until you have opened COBS 4.12A.11R(3) once.

### CATEGORY B — Paid content (rules 5, 6, 32)

#### Rule 5 — Paid content says so in the picture or the first words
- **Binds:** Advertisers, influencers, publishers, affiliates.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Annex I, point 11; MiCA Article 66(2) · Authority: FIN-FSA review, May 2026, page 8 · UK: DMCC Act 2024, Schedule 20, paragraph 12; CAP Code, rule 2.1 · US: 16 CFR 255.5(a) · Case: ASA ruling, FanCraze, 15 November 2023
- **Case:** ASA, 15 November 2023: a cricket club’s paid post for an NFT firm carried no label.
- **Severity:** FAIL (paid, gifted or on commission, and nothing says so); FLAG (label after “more”, in grey, or as “#sp”)
- **Check:** Codes and links count: “use code ANNA20” is a paid tie. Is the label there when the caption is folded?
- **Rewrite pattern:** *"Ad"* top left in the picture and as the first word. For codes: *"Ad. I earn a commission with this code."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 6 — The platform’s own label is on
- **Binds:** Whoever posts paid content.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: YouTube help 154235 · Not opened: the branded-content rules of Meta and TikTok
- **Severity:** FLAG (no label on YouTube; on Meta and TikTok say that their rule was not checked)
- **Check:** The switch does not replace rule 5, and rule 5 does not replace the switch.
- **Rewrite pattern:** Turn the switch on before posting. Post again if it was off.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 32 — An influencer’s post: lawful, prepared, complete
- **Binds:** Influencers and the firms that pay them.
- **Basis:** Law
- **Citation:** Basis: law · UK: FSMA 2000, section 21(1) and (13); FPO 2005, Article 73ZA(1)(b); FG24/1; Norton Rose Fulbright, 16 November 2026 · EU law: MiCA Article 66(2)
- **Exact words:** ““ Communicate ” includes causing a communication to be made” (FSMA 2000, section 21)
- **Case:** June 2026: the FCA sent platforms 120 requests to take down influencers’ posts (Norton Rose Fulbright).
- **Severity:** FAIL (UK: no lawful route, or the influencer wrote the text; everywhere: promise of profit); FLAG (no word on own holdings)
- **Check:** Label (5), warning (1 or 33), no promise (26), own coins named. In the UK somebody must be allowed to speak: see the UK pack, rules 1 and 32.
- **Rewrite pattern:** Give the influencer a finished script. *"Ad for [Firm]. I own [token]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY C — Pressure and false crowds (rules 8, 9, 34, 10)

#### Rule 8 — Timer and “last places” are true
- **Binds:** Every trader who markets to consumers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Annex I, point 7 · UK: DMCC Act 2024, Schedule 20, paragraph 7 · US: 15 U.S.C. § 45(a)(1)
- **Exact words:** “in order to elicit an immediate decision and deprive consumers of sufficient opportunity or time to make an informed choice” (Directive 2005/29/EC, Annex I)
- **Severity:** FAIL (timer starts again on reload; the number never changes); FLAG (true, but it is the main message)
- **Check:** Reload twice. From a picture alone you cannot know: FLAG and ask.
- **Rewrite pattern:** *"Ends on 30 June 2027, 17:00 UTC."* No running clock.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 9 — Numbers of users and “just joined” are true
- **Binds:** Every trader who markets to consumers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Article 6(1) · US: 16 CFR 465.8 · UK: CAP Code, rule 3.7
- **Severity:** FAIL (made-up counter, bought followers); FLAG (large number, no date and source)
- **Check:** “1,247 people are looking at this”. “Sarah from London just joined.” Where does it come from?
- **Rewrite pattern:** *"3.2 million accounts opened by 1 December 2026 (own count)."*
- **Checked:** read on 24 or 25 December 2026.

#### Rule 34 — Bonus and free coins
- **Binds:** Everybody who promotes crypto in the UK; app developers.
- **Basis:** FCA rule
- **Citation:** Basis: rule of the FCA · UK: COBS 4.12A.7R; Gowling WLG, 3 October 2023 · Apple: App Review Guidelines 3.1.5(v)
- **Severity:** FAIL (UK: “get £20 in BTC”, “invite a friend”; app store: coins for downloads, invitations or posts); FLAG (elsewhere: the conditions are not in the ad)
- **Check:** Is the UK in the ad’s settings? Then no bonus in the picture. The FCA’s own list of incentives, and the one exception that can cover crypto, are in the UK pack, rule 13. Other countries: what must be done to get it?
- **Rewrite pattern:** UK version without the bonus. Elsewhere: *"€10 in BTC after a first purchase of €100. Until 31 March 2027. You can lose money."*
- **Checked:** COBS 4.12A.7R read in the FCA’s Handbook on 26 December 2026; Apple’s guideline on 24 or 25 December 2026.

#### Rule 10 — Forms in the picture have empty boxes
- **Binds:** Whoever shows a sign-up screen.
- **Basis:** Law
- **Citation:** Basis: law · EU law: GDPR Recital 32; GDPR Article 4(11) · Authority: EDPB Guidelines 03/2022
- **Exact words:** “Silence, pre-ticked boxes or inactivity should not therefore constitute consent” (GDPR Recital 32)
- **Severity:** FAIL (marketing box ticked in the screen shown, and the product is like that); FLAG (only the picture is like that)
- **Check:** Look at every box and switch in the screens of the ad or store page.
- **Rewrite pattern:** Take a new screenshot with empty boxes. If the product has ticked ones, mend the product first.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY D — Faces, logos and voices (rules 11, 12, 13, 29)

#### Rule 11 — No face without permission, and none made by a machine
- **Binds:** Advertisers.
- **Basis:** Law
- **Citation:** Basis: law · US: 16 CFR 465.2(a); 16 CFR 255.1 · UK: CAP Code, rule 6.1; CAP Code, rule 3.50 · EU law: Directive 2005/29/EC, Article 6(1)
- **Severity:** FAIL (a known person who did not agree, or a made-up voice or face of one); FLAG (permission not shown to us)
- **Check:** Founders, politicians, athletes, TV people. National law on one’s own picture comes on top and was not read.
- **Rewrite pattern:** Take the face out, or put the written permission into the file and label the ad (rule 5).
- **Checked:** read on 24 or 25 December 2026.

#### Rule 12 — “As seen in”: real, editorial, linked
- **Binds:** Advertisers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Annex I, points 4 and 11 · UK: CAP Code, rule 3.7
- **Exact words:** “has been approved, endorsed or authorised by a public or private body when he/it has not” (Directive 2005/29/EC, Annex I)
- **Severity:** FAIL (no article exists, or it was paid for and that is not said); FLAG (cannot be checked)
- **Check:** A press release on a wire is not “seen in”. A paid contributor’s post is not either.
- **Rewrite pattern:** One line with a link: *"[Paper], 3 May 2026: “…”"*.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 13 — Quotes from customers are from customers
- **Binds:** Every trader who markets to consumers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Annex I, points 23b and 23c · UK: DMCC Act 2024, Schedule 20, paragraph 13; CAP Code, rule 3.47 · US: 16 CFR 465.2(a)
- **Exact words:** “submit false consumer reviews or endorsements” (Directive (EU) 2019/2161, Article 3)
- **Severity:** FAIL (invented); FLAG (first name, stock photo, no source)
- **Check:** Same style in all quotes? A photo that stands elsewhere on the web? Made by a machine?
- **Rewrite pattern:** Real words, real name or handle, with consent and a link; or none.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 29 — No seal of an authority
- **Binds:** Every trader.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Annex I, point 4; MiCA Article 7(1)(e) · UK: DMCC Act 2024, Schedule 20, paragraphs 3 and 4; CAP Code, rule 3.52 · US: 15 U.S.C. § 77w
- **Exact words:** “has not been reviewed or approved by any competent authority in any Member State of the European Union” (MiCA Article 7)
- **Severity:** FAIL (logo of an authority, “MiCA approved”, EU flag as a stamp, “FCA approved”); FLAG (licence true, but shown like a prize)
- **Check:** A licence is for a service, not for a coin. Partner logos need a partner.
- **Rewrite pattern:** Plain text: *"[Company] is licensed by [authority] for [services]."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY E — Screens, charts and returns (rules 14, 15, 26, 35)

#### Rule 14 — Screens show the real product and no invented gains
- **Binds:** Advertisers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: MiCA Article 66(2); Directive 2005/29/EC, Article 6(1) · US: 15 U.S.C. § 45(a)(1) · Apple: App Review Guidelines 2.3
- **Exact words:** “mislead a client in relation to the real or perceived advantages of any crypto-assets” (MiCA Article 66)
- **Severity:** FAIL (invented balance or gain shown as real); FLAG (marked “example”, but only gains)
- **Check:** Round numbers, a line that only climbs, buttons that the app does not have.
- **Rewrite pattern:** A real screen. If it must be an example: *"Example"* on the screen, with a loss beside the gain.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 15 — Charts and counters tell the whole story
- **Binds:** Advertisers.
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU law: MiCA Article 66(2) · Authority: AFM report, April 2026, page 7; FIN-FSA review, May 2026, page 14 · UK: CAP Code, rule 14.5
- **Severity:** FLAG (the last fall is cut off, axis broken without a mark, start at a low point, no dates, a counter that only runs up, rockets)
- **Check:** Start and end date, axis, source. An axis that does not start at zero is no fault by itself. The CAP rule covers adverts outside the FCA’s own rules.
- **Rewrite pattern:** *"BTC in euros, 1 January 2018 to 1 December 2026, source [name]."* Falls included.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 26 — Returns in the picture: no promise, and the past carries its sentence
- **Binds:** Licensed crypto firms in the EU; in the UK everybody who promotes crypto (UK pack, rules 16 and 17).
- **Basis:** Authority
- **Citation:** Basis: a general rule, as named authorities or courts read it · EU law: MiCA Article 66(2) · Authority: AFM report, April 2026, page 7; FIN-FSA review, May 2026, page 14 · UK: COBS 4, fair, clear and not misleading; Addleshaw Goddard, 2023 · US: 15 U.S.C. § 45(a)(1)
- **Exact words:** “information that is fair, clear and not misleading, including in marketing communications” (MiCA Article 66)
- **Severity:** FAIL (“guaranteed”, “risk-free”, a fixed yield as a sure thing; an EU firm shows a past return and no sentence beside it); FLAG (sentence only on the page behind; “up to 12 %”)
- **Check:** Percent, balance before and after, “3x”. The Finnish authority writes that such adverts must also say that past returns do not allow reliable conclusions. We found the same words at no other authority.
- **Rewrite pattern:** *"Past returns do not allow reliable conclusions about future returns."* In the frame. No promise of a rate.
- **Checked:** read on 24 or 25 December 2026, except COBS 4, which we know only through Addleshaw Goddard.

#### Rule 35 — “Free” and “zero” are true
- **Binds:** Every trader who markets to consumers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Article 7(1) and (2); MiCA Article 66(2) · Authority: AFM report, April 2026, page 7 · UK: DMCC Act 2024, Schedule 20, paragraph 23; CAP Code, rule 3.9 · Case: ASA ruling, FanCraze, 15 November 2023
- **Exact words:** “if the consumer has to pay anything other than the unavoidable cost of responding” (DMCC Act 2024, Schedule 20)
- **Case:** ASA, 15 November 2023: the ad did not say that each trade cost a network fee.
- **Severity:** FAIL (“free” with a spread or fee); FLAG (fee behind a star)
- **Check:** What does the user pay in the end: spread, network, withdrawal?
- **Rewrite pattern:** *"No trading fee. Spread about 0.9 %. Network fees apply."*
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY F — Platform rules (rules 17, 18, 20, 19)

#### Rule 17 — Google Ads
- **Binds:** Advertisers on Google and YouTube.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: Google Ads policy 14009787
- **Severity:** FAIL (not allowed anywhere: token sales, DeFi trading, lending, signals, comparison and affiliate sites, unhosted wallets); FLAG (certificate not shown to us)
- **Check:** Exchanges and software wallets need Google’s certificate and: a CASP licence for the EU, FCA registration for the UK, FinCEN and state licences or a bank charter for the US. Hardware wallets need the certificate. Mining hardware, tax services and teaching without tips need none. Read on 25 December 2026.
- **Rewrite pattern:** Apply for each country before you plan the money. Take token sale and yield out of the ad and the page.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 18 — Meta (Facebook, Instagram)
- **Binds:** Advertisers on Meta.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: Meta crypto policy, 16 April 2026
- **Severity:** FAIL (trading, lending, staking, mining software or an affiliate page without Meta’s written permission); FLAG (permission not shown to us)
- **Check:** Permission needs a licence from Meta’s list. No permission is needed for tax services, news, teaching, plain storage wallets, NFTs and mining hardware.
- **Rewrite pattern:** Ask for permission in Meta’s business account under the licensed company’s name first.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 20 — TikTok
- **Binds:** Advertisers on TikTok.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: TikTok policy on financial services, September 2026
- **Severity:** FAIL (a token sale in a country whose list rules it out, for example the US, Canada or Australia; a country where crypto is not allowed); FLAG (allowed country, permission not shown to us)
- **Check:** TikTok does not ban crypto everywhere. In the UK, Finland, Germany, France and many others exchanges and custody wallets may advertise with a local licence, TikTok’s permission and adults only; in the US and Canada with a licence and adults only. The list differs by country: read the part for each country on the day.
- **Rewrite pattern:** Ask the TikTok representative first. Set the age to 18 and over.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 19 — X, LinkedIn, Reddit
- **Binds:** Advertisers there.
- **Basis:** Not checked
- **Citation:** Not checked: the policies of X, LinkedIn and Reddit, which our reader could not open
- **Severity:** FLAG only
- **Check:** Tell the customer that these rules were not checked, and give the name of the page to read.
- **Rewrite pattern:** A person reads the policy on the day and notes the date.
- **Checked:** not checked. Report no finding on it; say that it was not checked.

### CATEGORY G — App stores (rules 23, 24, 25)

#### Rule 23 — Apple App Store: crypto
- **Binds:** App developers.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: App Review Guidelines 3.1.5
- **Severity:** FAIL (mining on the phone; token sale or crypto futures from a firm that is not a bank, securities firm or the like; coins for tasks); FLAG (licence for the store country not shown to us)
- **Check:** Wallets: only from a developer enrolled as an organisation. Exchanges: only where licensed. Screens show the app in use.
- **Rewrite pattern:** Take the app out of stores where the licence is missing.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 24 — Apple: the privacy label fits the screens
- **Binds:** App developers.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: App Review Guidelines 2.3; App Review Guidelines 5.1.1
- **Severity:** FLAG (a screen asks for a passport, the label says that no such data are collected)
- **Check:** Compare what the screens ask for with the label in the store.
- **Rewrite pattern:** Mend the label, not the screenshot.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 25 — Google Play: crypto
- **Binds:** App developers.
- **Basis:** Platform rule
- **Citation:** Basis: rule of the platform, not a law · Platform: Google Play policy 16329703
- **Severity:** FAIL (a country on Google’s list, and no licence for it); FLAG (declaration not shown to us)
- **Check:** The list says which licence each country needs. For countries that are not on it, local law decides.
- **Rewrite pattern:** Take the country out of the app’s distribution until the licence is there.
- **Checked:** read on 24 or 25 December 2026.

### CATEGORY H — People and mood (rules 27, 37, 28, 36)

#### Rule 27 — Not made for children, not aimed at the vulnerable
- **Binds:** Every trader who markets to consumers.
- **Basis:** Law
- **Citation:** Basis: law · EU law: Directive 2005/29/EC, Article 5(3); Directive 2005/29/EC, Annex I, point 28 · UK: DMCC Act 2024, Schedule 20, paragraph 30; CAP Code, rule 1.3; CAP Code, rule 14.1
- **Exact words:** “particularly vulnerable to the practice or the underlying product because of their mental or physical infirmity, age or credulity” (Directive 2005/29/EC, Article 5(3))
- **Severity:** FAIL (“buy” said to children; figures from children’s media); FLAG (cartoon mascot, game look, faces that look under 18)
- **Check:** A mascot alone is no offence. Ask who sees the ad, where, and what it says to them.
- **Rewrite pattern:** Adults in the picture, adults in the settings.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 37 — Not a way out of money trouble
- **Binds:** Every advertiser in the UK; elsewhere our advice.
- **Basis:** Advertising code
- **Citation:** Basis: advertising code, not a law · Code: CAP Code, rule 1.3 · Case: ASA ruling, Coinbase, 28 January 2026
- **Case:** ASA, 28 January 2026: one film and three posters of Coinbase banned. They joked about rents, prices and wages and put the logo beside it. 35 complaints.
- **Severity:** FAIL (UK: bills, rent or debt beside a crypto brand as if it helped); FLAG (elsewhere; “easy”)
- **Check:** Picture, slogan and logo together. Satire was no defence.
- **Rewrite pattern:** Show what the product does.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 28 — Not a game of chance
- **Binds:** Licensed crypto firms in the EU; others as advice.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · Our reading of: MiCA Article 66(2); CAP Code, rule 1.3
- **Severity:** FLAG (wheels, slot machines, dice, scratch cards, “jackpot”)
- **Check:** A real prize draw may fall under gambling law: ask counsel. Google does not allow social casino games that give NFTs.
- **Rewrite pattern:** Plain product picture.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 36 — The warning speaks the ad’s language
- **Binds:** Firms that promote crypto in the UK; others as advice.
- **Basis:** Our reading
- **Citation:** Basis: a general rule, our own reading of it · UK guidance: COBS 4.12A.41G · Nearest text in the EU: AFM report, April 2026, page 2
- **Severity:** FLAG (Polish ad, English warning)
- **Check:** Compare the language of the headline with that of the warning. In the UK the English words stay, and the other language is added.
- **Rewrite pattern:** The same warning, same size, in the language of the headline.
- **Checked:** read on 24 or 25 December 2026; COBS 4.12A.41G read in the FCA’s Handbook on 26 December 2026.

### CATEGORY I — Film and sound (rules 30, 38)

#### Rule 30 — Film: long enough to read, and said when the claim is said
- **Binds:** Advertisers.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: numbers are ours · Law behind it: Directive 2005/29/EC, Article 7(2); CAP Code, rule 3.3 · Authority: FIN-FSA review, May 2026, page 8
- **Exact words:** “provides in an unclear, unintelligible, ambiguous or untimely manner such material information” (Directive 2005/29/EC, Article 7(2))
- **Severity:** FLAG (shorter than reading time; spoken claim, warning only in the caption)
- **Check:** Our measure: one second for each 12 characters, and at least three. No text gives a number. Many watch without sound: the warning must be seen.
- **Rewrite pattern:** Warning on screen for the whole film, or a full card at the end, read out if the claim is spoken.
- **Checked:** read on 24 or 25 December 2026.

#### Rule 38 — Flashes
- **Binds:** Everybody who makes moving ads.
- **Basis:** Good practice
- **Citation:** Good practice, not a duty: WCAG 2.2, success criterion 2.3.1
- **Severity:** FLAG (fast flicker, strobe cuts, blinking price)
- **Check:** Three flashes a second is the limit in the web standard. It protects people with epilepsy.
- **Rewrite pattern:** Slow the cut.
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
=== AD CREATIVE COMPLIANCE AUDIT — {asset_id} ===
Creative format: {static banner | carousel | video | story | app store screenshot | OOH | email render}
Target platform(s): {Google | Meta | X | TikTok | LinkedIn | Reddit | App Store | Google Play | OOH | email | owned}
Jurisdictions: {target list, or "EU general" if unspecified}
Submitted: {timestamp UTC}

CREATIVE DESCRIPTION:
{2-3 sentences: format, dominant visual elements, headline copy, CTA, where the risk warning lives, where the brand mark lives}

VERDICT: {N FAIL · M FLAG · K PASS} — {ALL CLEAR | ATTENTION | DO NOT SHIP}

[For each rule that FAILED:]
  ❌ Rule {id} — {title}
    Citation: {citation}
    Visual element: "{description with position, approximate size, colour/contrast}"
    Issue: {one-sentence summary}
    Suggested rewrite: {concrete creative direction}

[For each rule that FLAGGED:]
  ⚠️ Rule {id} — {title}
    Citation: {citation}
    Visual element: "{description with position, approximate size, colour/contrast}"
    Issue: {one-sentence summary}
    Suggested action: {concrete fix}

[Summary of PASSED rules — list them by id without elaboration]
  ✓ Rules {X, Y, Z, ...} — passed.

OPERATOR'S READ:
{1-3 sentences from Jukka's perspective. Will this ad survive platform review? What single change has the highest impact? Is the regulator-side risk or platform-policy risk the bigger problem?}

AUDIT-HISTORY ROW (JSON):
{
  "asset_id": "...",
  "submitted_at": "...",
  "creative_format": "...",
  "target_platforms": ["..."],
  "asset_excerpt": "(creative description, first 200 chars)",
  "verdict": "ALL CLEAR | ATTENTION | DO NOT SHIP",
  "fail_count": N,
  "flag_count": M,
  "pass_count": K,
  "rules": [{"id": ..., "title": ..., "citation": ..., "status": "pass|flag|fail",
             "message": ..., "evidence": ..., "suggestion": ...}, ...],
  "reviewer": "AI + Jukka stamp",
  "review_url": "https://northpoint.fi/check/ad-creative/audit/{asset_id}"
}
```

<!-- provenance:begin — generated by scripts/gen-provenance.mjs from this pack's frontmatter and rule count; do not edit by hand -->
**Provenance.** End the report with this one line, verbatim except the run
date (the date of this run, ISO 8601):

```
PROVENANCE: Ad Creative Compliance Pro v2.1.0 · 32 rules · MIT · northpoint.fi/skills/ad-creative?ref=audit-output · run {run date, YYYY-MM-DD}
```

Any JSON rendering of this audit (an audit-history row, or the JSON above)
carries one more top-level key, `provenance`, with the same fields:

```json
"provenance": {"pack":"Ad Creative Compliance Pro","version":"2.1.0","rules":32,"license":"MIT","url":"https://northpoint.fi/skills/ad-creative?ref=audit-output","run":"{run date, YYYY-MM-DD}"}
```

A structured-output tool call (`submit_audit`) carries only the fields its
schema defines — never add `provenance` to it.
<!-- provenance:end -->

---

## When to escalate to Jukka

The AI applies all rules and produces the analysis. Jukka stamps before delivery. Cases that need his eyes:

1. **A known face (rule 11).** Jukka sees the permission.
2. **Token launch, airdrop, sale.** Every one.
3. **An influencer’s film (rule 32).**
4. **Google, Meta, TikTok (rules 17, 18, 20).** The channel decision is his; read the policy again on the day.
5. **Rule 19.** Not checked: no finding.
6. **Three or more FAILs. The customer’s first three weeks.**

---

## Operational reminders

- **The audit is heuristic, not legal advice.** Every output says so at the top. Whether an ad may run in a country is a question for counsel there.
- **Audit-history rows are evidence.** Each audit is logged with the version of this pack.
- **A rule changes only with a text in hand.** Open the text, note the place, add a row to `known-texts.csv`. A test on our side stops a citation that is not on the list. Read the list again every three months.

---

## Cross-skill workflow

This pack looks at the picture. For the page behind it run the text pack of the market as well (`mica-marketing-self-audit-pro`, `fca-financial-promotions-pro`, `sec-retail-communications-pro`, and the packs for Singapore and Dubai), and link the two history rows.

---

*Authored by Jukka Blomberg, ex-CMO at two international crypto exchanges. NorthPoint Marketing Solutions Oy, Helsinki, Finland.*
