# Keyword plan for aminganja.com (14 December 2026)

Goal: get hired remotely (Flutter role) and win Flutter and Supabase projects from startups.

## How to read this

No Ahrefs, Semrush or Search Console data was available, so **search volume is Unknown** for every keyword below. I did not guess numbers. What I measured:

- **Demand signal (Proxy):** the phrase appears in Google Autocomplete (en-US, harvested 14 Dec 2026). Autocomplete only shows phrases people really type, but it does not give a volume.
- **Competition (Measured by SERP sample, 14 Dec 2026):** who holds the top results for the query.
- Opportunity scores are NOT_SCORED because volume is missing. Priority below is a judgment from intent plus how weak the top results are.

To get real volumes for free: connect Google Search Console (Search Analytics, filter positions 5 to 20) after about 4 weeks, and use Google Keyword Planner for ranges.

## Where I cannot win, and why

| Keyword | Evidence | Verdict |
|---|---|---|
| hire flutter developer, hire flutter developers india, flutter app development company | Autocomplete is full of "hire dedicated flutter developers in india" and similar. Results are agencies and marketplaces. | Head terms are agency territory. Skip. |
| flutter app development company ahmedabad | Clutch (386 listed firms), GoodFirms, IndiaMART. | Directory sites hold it. A personal site does not fit "company". |
| hire supabase developer | Upwork, Toptal, Contra, Codementor, Arc, Fiverr, three agencies. | Marketplace domains. Use the modifier below instead. |
| flutter developer salary, jobs, fresher | Job boards and salary sites. | Wrong intent, you want to be hired, not compared. |

## Winnable keywords

Funnel: BOFU = someone ready to hire. MOFU = a developer or founder solving a problem, who may hire after reading.

| # | Keyword | Intent | Funnel | Competition (SERP sample) | Page | Status |
|---|---|---|---|---|---|---|
| 1 | flutter developer ahmedabad | Commercial | BOFU | Autocomplete confirms the phrase. Results lean to agencies and directories, few personal sites. | /services/flutter-developer-ahmedabad | Built |
| 2 | hire remote flutter developer | Transactional | BOFU | Agencies, but few solo developers with live store apps. | /services/hire-remote-flutter-developer | Built |
| 3 | flutter supabase developer, hire supabase developer flutter | Transactional | BOFU | The Supabase marketplaces dominate the general phrase. Adding Flutter narrows it. | /services/supabase-backend-development (title now "Flutter and Supabase Developer for Hire") | Retitled |
| 4 | flutter in app purchase product not found | Informational, problem | MOFU | Apple forum threads, RevenueCat community, GitHub issues. No polished guide in the sample. | /blog/flutter-in-app-purchase-product-not-found | Built |
| 5 | supabase vs firebase flutter | Informational, comparison | MOFU | LogRocket, Zapier, Supabase, Medium. Strong domains, but a first-hand angle for Flutter is thin. | /blog/supabase-vs-firebase-for-flutter | Built, harder |
| 6 | supabase row level security flutter multi role | Informational | MOFU | Supabase docs plus dev.to and Medium posts. Mostly generic, few real multi-role Flutter examples. | /blog/supabase-row-level-security-flutter-roles | Built |
| 7 | flutter razorpay subscription | Informational | MOFU | Razorpay and FlutterFlow docs only. Docs do not cover the full subscription lifecycle (plans, webhooks, cancellation). | Not written yet | Next post |
| 8 | flutter bloc clean architecture folder structure / example | Informational | MOFU | Mostly GitHub repos and tutorials. Medium competition. | Not written yet | Later |
| 9 | flutter shorebird codemagic ota patch | Informational | MOFU | Autocomplete suggests interest. Low content volume expected. | Not written yet | Later, uses Dyshez experience |

## Content calendar

1. This week: publish the 2 service pages and 3 posts above. Submit the sitemap in Search Console.
2. Next: "Razorpay subscriptions in Flutter: plans, webhooks and cancellation" (keyword 7). Write it from your own implementation so it adds something the docs do not.
3. Then: "Flutter BLoC with Clean Architecture: folder structure I use" (keyword 8), using a trimmed SocietyLedger structure.
4. Then: "Shipping Flutter fixes without a store release: Shorebird with Codemagic" (keyword 9), from the Dyshez setup.
5. Each post: link to one service page and to /contact, and link back from the service page.

## Off-page (this is where the real ranking lift comes from)

A new site cannot out-rank Clutch or Upwork on authority. Authority has to come from outside:

- LinkedIn: headline and About already use the keywords. Post each blog article there.
- GitHub: pin 2 repos, add a README that links to aminganja.com. Publish a small Flutter plus Supabase starter if you can.
- dev.to or Medium: republish posts with a canonical link back to your site.
- Profiles: Clutch and GoodFirms accept freelancers. Upwork and Contra profiles link back to the site.
- Google Business Profile does not fit a solo remote developer, skip it.

## Checks to run after publishing

- Search Console: submit /sitemap.xml, inspect the 5 new URLs, request indexing.
- After 4 weeks: export queries, find positions 5 to 20, improve those pages first.
- Rich results test on /services/* (FAQ) and /blog/* (Article).
