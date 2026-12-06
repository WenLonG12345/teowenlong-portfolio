---
title: "My 2026 Wrapped: Two AI Jobs, 2,817 Commits and a Convention at KLCC"
date: "2026-12-06"
description: "A look back at 2026: voice agents at Revolab, merchant self-onboarding for ILMUchat at YTL AI Labs, and the freelance systems behind a card convention, two grading labs and a property ERP."
tags: ["Year in Review", "Career", "AI Products", "Freelance"]
coverImage: "../../src/assets/images/2026-wrapped.png"
---

Music apps send you a Wrapped every December. Git doesn't, so I built my own from the GitHub API and a few lines of awk.

The year had two halves. Until June I was at Revolab, building the front end for AI voice agents. From June I've been at YTL AI Labs, working on ILMUchat. Around both jobs ran a studio's worth of freelance work: a card convention, two grading labs, a property firm, a garage and a Muay Thai gym.

One caveat before the numbers. Day-job code lives in company repos, so the commit counts below cover my own GitHub account and my freelance clients. The two jobs that paid the rent don't show up in them at all.

## The numbers

| | 2026 (to 6 Dec) |
|---|---|
| Commits | 2,817 (2,178 without merge commits) |
| Merged pull requests | 952 |
| Repositories | 27 |
| Days with at least one commit | 247 |
| Longest streak | 61 days, 28 Sep to 27 Nov |
| Busiest day | 16 Nov, 108 commits |

Here is how I pulled them. One request per repo, paginated, flattened to a TSV of repo, date and subject line:

```bash
while read -r repo; do
  gh api --paginate "repos/$repo/commits?author=$GH_USER&since=2026-01-01T00:00:00Z" \
    --jq ".[] | [\"$repo\", .commit.author.date[:10], (.commit.message | split(\"\n\")[0])] | @tsv"
done < repos.txt > c2026.tsv
```

The streak is a few lines of awk over the sorted, distinct dates. It converts each date to a day number and counts how long consecutive days keep coming:

```bash
cut -f2 c2026.tsv | sort -u | while read -r d; do date -j -f %F "$d" +%s; done |
  awk '{ day = int($1 / 86400) }
       { run = (day == prev + 1) ? run + 1 : 1; prev = day }
       run > best { best = run }
       END { print best }'
```

And the shape of the year, one block per 25 commits:

```text
Jan   35  █▍
Feb   66  ██▋
Mar   61  ██▍
Apr  101  ████
May  119  ████▊
Jun  141  █████▋
Jul  133  █████▎
Aug  175  ███████
Sep  168  ██████▋
Oct  623  ████████████████████████▉
Nov  916  ████████████████████████████████████▋
Dec  279  ███████████▏  (so far)
```

That cliff in October is a convention. More on that below.

## January to June: voice agents at Revolab

[RevoCall](https://revocall.ai) is Revolab's AI call agent for inbound call centres. It answers in Malay, Manglish and Malaysian English, and hands the call to a human when the customer needs one. I led the front end of the platform that enterprises use to build, deploy and manage those agents: React, Next.js and TypeScript on top of Go services, deployed to AWS EKS.

![RevoCall, the voice-agent management platform](../../src/assets/images/revocall.png)

The part I'd point other front-end engineers to is the contract between the UI and the Go services. Every call went through ConnectRPC, so the TypeScript client was generated from the same protobuf files the backend compiled against. A renamed field broke the build instead of a page. I wrote up the full setup in [Building Type-Safe APIs with ConnectRPC](/blog/connectrpc-golang-react).

The other product was ReVa, a voice agent inside Arab Bank's Reflect mobile banking app. Customers make banking requests in plain language, by voice, without leaving the app.

![ReVa inside the Reflect banking app](../../src/assets/images/reva.png)

## June to now: Buka Gerai at YTL AI Labs

ILMUchat is YTL AI Labs' assistant built for how Malaysians talk. My feature for the second half of the year is Buka Gerai, Malay for "open a stall": a way for a merchant to start selling inside ILMUchat without building anything new.

The merchant side is a single button. A shop owner who already runs an EasyStore store opens **My shop** and connects it.

![ILMUchat's My shop page before a store is connected](../../src/assets/images/blog/2026-wrapped/ilmuchat-my-shop.webp)

Two promises on that screen shaped most of the engineering. ILMUchat reads the live catalogue on every request, so there is no second copy of the products to keep in sync. And payment lands in the merchant's own gateway: the merchant stays the merchant of record, and ILMUchat never touches a card.

Connecting is a standard OAuth install on EasyStore's side, asking for three things: read the store's basic information, read products, and modify orders.

![EasyStore asking the merchant to install ILMUchat](../../src/assets/images/blog/2026-wrapped/ilmuchat-easystore-install.webp)

Behind it sits Dapur ("kitchen"), our ops portal. Each merchant is attached to an adapter: `easystore` for EasyStore shops, `generic_rest` for a shop with its own API, and a dedicated one for a ticketing partner. ILMUchat hosts the checkout surface for the merchant, so the shop changes no code. The **Test** button calls the merchant's API through the adapter and reports what came back. Here it found 33 products in 204.5 ms.

![Dapur's merchant list with adapters, a connection test and a test transaction](../../src/assets/images/blog/2026-wrapped/ilmuchat-dapur-merchants.webp)

The buyer side is a chat. Ask to buy something from a shop and the reply comes back as product cards with live prices, a sold-out state and a **Buy now** button. The store in these screenshots, ThunderMachi, is my own test shop.

![Product cards from a connected store inside an ILMUchat conversation](../../src/assets/images/blog/2026-wrapped/ilmuchat-product-cards.webp)

## Nights and weekends: the freelance year

Saturdays and Sundays account for 728 of the 2,817 commits. This is where the commit graph comes from, built and shipped through my studio, [twlworks](https://www.twlworks.com).

### TCGKL: a card convention at KLCC

TCGKL runs trading-card events in Kuala Lumpur, and its site was my biggest repo of the year at 1,058 commits. The work through spring was the everyday platform: event pages, bookings, a merch store that keeps selling after each show.

Then came TCGKL Convention 2026, 6 to 8 November at the Kuala Lumpur Convention Centre, with 14 artists signing on site. October and November were the run-up and the event itself. Across the platform this year that meant 10,000+ entry places booked and 6,000+ QR passes scanned at the door.

![The TCGKL Convention 2026 event page](../../src/assets/images/blog/2026-wrapped/tcgkl-convention.webp)

Three things from that stretch became their own posts. Attendees paid booths with event coins, which had to survive five phones tapping **Pay** at once ([Cashless Event Coins](/blog/cashless-event-coins)). The site went bilingual in phases behind a URL allowlist ([Phased i18n](/blog/phased-i18n-feature-flags)). And two days before doors opened, a k6 rehearsal pushed 254,441 requests through the stack with zero failures ([Load-Testing Convention Day with k6](/blog/k6-load-testing-convention-day)).

The stamp rally was the smallest feature of the event: scan a QR at each booth, collect the set, claim a prize. The counter now reads 984 prizes claimed.

![The stamp rally page with 984 prizes claimed](../../src/assets/images/blog/2026-wrapped/tcgkl-stamp.webp)

### Aerograding and MAG: two grading labs

Aerograding takes cards in, sends them to PSA, CGC, Beckett, TAG or MAG, and hands them back. Its walk-in counter takes card, DuitNow QR, cash, bank transfer or store credit, and no card leaves the shop until its payment is verified.

![Aerograding's walk-in intake screen](../../src/assets/images/blog/2026-wrapped/aerograding-walkin.webp)

MAG grades cards itself. Graders work a bilingual station, score four subgrades from the keyboard, and a second reviewer checks every grade before a certificate number exists. Anyone holding a MAG slab can scan it and see the certificate. MAG launched in August and took 150+ orders in its first two months.

![MAG's grading station with four subgrades and the final grade](../../src/assets/images/blog/2026-wrapped/maggrading-station.webp)

![MAG's public certificate check](../../src/assets/images/blog/2026-wrapped/maggrading-verify.webp)

The full path from intake to that public page is in [Card Grading Software](/blog/card-grading-station-verifiable-certificates). Both labs push status changes to customers through an outbox table, which got its own post: [The Outbox Pattern for Small Teams](/blog/outbox-pattern-small-teams).

### Regal: leases in June, an ERP in November

Regal Global started in June with a leasing platform. Tenants, landlords and agents work from the same records, and every lease carries a signed agreement generated from the firm's own template.

![A lease agreement generated in the Regal leasing platform](../../src/assets/images/blog/2026-wrapped/regal-agreement.webp)

In November the same sign-in grew into Regal's ERP, with sales, commission, claims and payouts. That was the busiest day of my year: 108 commits on 16 November, 95 of them on the commission engine. A rounding choice in commission code changes what an agent is paid, so the engine runs against 25 hand-worked examples before anything ships ([A Commission Engine Checked Against 25 Golden Examples](/blog/commission-engine-golden-examples)).

![The Regal ERP sales list](../../src/assets/images/blog/2026-wrapped/regal-erp-sales.webp)

### A garage, a gym and a sales agent

Cheng Yo Garage started in October. Dispatch, driver updates and website bookings meet on one calendar, and drivers report job status, payment slips and leave from their phones.

![Cheng Yo Garage's dispatch calendar](../../src/assets/images/blog/2026-wrapped/chengyo-calendar.webp)

Hercules, a Muay Thai gym, came in April. The owner runs invoices, packages and check-ins from a tablet at the front desk, and 567 paid invoices moved across from the old invoicing tool on the way in.

![Hercules package pricing](../../src/assets/images/blog/2026-wrapped/hercules-pricing.webp)

The newest project started on 17 November: an AI sales agent that answers car buyers on WhatsApp. It doesn't go live until it clears a 220-case evaluation gate, which I wrote about in [A 220-Case Go-Live Gate for an AI Sales Agent](/blog/ai-sales-agent-eval-gate).

## What the graph doesn't show

The quiet months matter more than the October cliff. January to May was under 120 commits a month because most of my hours went into RevoCall, and none of that is in the data. The same goes for Buka Gerai from June.

The streak also flatters me. Sixty-one days in a row includes plenty of one-line fixes from convention week. A better year would have the TCGKL load test in September instead of two days before the doors opened, and finance's sign-off on the commission examples before the engine merged.

For 2027 I want fewer repos and more depth: get Buka Gerai in front of real merchants, take the WhatsApp agent through its full gate, and give the grading labs a quieter year than this one.
