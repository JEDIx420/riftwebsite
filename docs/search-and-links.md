# How people find Rift

Release plan · 14 December 2026

The canonical address is [rift.lt](https://rift.lt/). The same build is available on [Cloudflare Workers](https://rift.swir-victoryweb.workers.dev/). Eagle Eye’s existing links currently use [the original Pages address](https://riftwebsite.pages.dev/).

## What each page should answer

| Visitor question | Main destination | Next step |
| --- | --- | --- |
| Can AI reconcile our records locally? | `/` | Adjust a cloud discount, inspect the sample invoice, join the waitlist |
| What can the agent do on its own? | `/product/#agents` | See what happened with a local 1.7B model in `/benchmarks/#agents` |
| How do we check an AI migration? | `/solutions/agent-migrations/` | Try the opt-out example and review the separate billing migration study |
| Can we catch a cloud billing mistake? | `/solutions/cloud/` | Compare compute, storage and backup costs and request a tailored evaluation |
| Can we check actual access against approvals? | `/solutions/cybersecurity/` | Compare approved and assigned roles and review data handling |
| Can we reconcile accounts across two ledgers? | `/solutions/banking/` | Inspect the month-end example and ask about an evaluation |
| How can I reproduce the developer example? | `/developers/` | Download the two files, schema and CLI output |
| How large were the tests? | `/benchmarks/` | Open a study for the inputs, method and limits |

The site uses permanent, crawlable links and descriptive text following [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). Each page has its own heading, title, description and canonical URL. The homepage identifies Rift and its publisher with SoftwareApplication structured data. The sitemap lists all 27 pages.

## Existing links from Eagle Eye

Verified in the public HTML on 14 December. The five links come from three pages on one domain.

| Source | Current Rift destination |
| --- | --- |
| [Rift overview](https://eagleeyesystems.in/rift) | `/`, `/product/`, `/developers/` |
| [Product catalog](https://eagleeyesystems.in/products) | `/` |
| [Showcase](https://eagleeyesystems.in/showcase) | `/` |

Keep these URLs working. Eagle Eye’s overview has an inventory demo. The Rift site goes further with sample comparisons, the local model plan and the experimental results.

## Links in this preview

- The footer identifies [Eagle Eye Systems](https://eagleeyesystems.in/) and links to [its calculators](https://eagleeyesystems.in/tools).
- The product and security pages connect deployment questions to the [architecture guide](https://eagleeyesystems.in/blog/private-ai-infrastructure-enterprise-architecture-guide) and [private AI services](https://eagleeyesystems.in/solutions/private-ai-infrastructure).
- The cloud page links to the [hosted versus private AI cost calculator](https://eagleeyesystems.in/tools/rag-cost-calculator) for document search. It does not quote Rift prices.
- The agent pages connect the examples to a [handoff exercise](https://eagleeyesystems.in/academy/curriculum/14-agent-engineering/40-multi-session-handoff) and the [orchestration handbook](https://eagleeyesystems.in/blog/enterprise-ai-orchestration-handbook-2026).

## Suggested new inbound links after launch

These are proposed edits to other sites. No changes were made to the Eagle Eye website.

| Priority | Placement | Suggested linked wording | Destination |
| --- | --- | --- | --- |
| 1 | Eagle Eye Rift page, after the inventory example | See how Rift handled seven reconciliation tests | `/benchmarks/` |
| 2 | Eagle Eye Academy handoff lesson, after the exercise | Check whether an agent tested its latest edit | `/solutions/agents/` |
| 3 | Orchestration handbook, where the author discusses verification | Verify customer preferences after an AI migration | `/solutions/agent-migrations/` |
| 4 | Product documentation or release notes, if made public | Reproduce the two-file settlement example | `/developers/` |

For independent coverage, the reusable material is the fee dataset and the benchmark methodology. Offer the exact example and results to authors writing about payment testing or agent verification, with clear experimental limits. Keep those materials available at stable URLs.

## Release checks and measurement

1. Confirm the final public domain. If it changes, set `NEXT_PUBLIC_SITE_URL` before building and preserve paths when redirecting old addresses. Only change links at Eagle Eye after their destinations resolve publicly.
2. Build and run `npm run test:site` against the local Pages preview. Confirm live storage for the early-access list before collecting real addresses.
3. After an approved launch, submit the sitemap in the verified Search Console property. Check the homepage, three new workflow pages and benchmark index for correct canonical selection and indexing.
4. Review impressions, clicks and queries by landing page every four weeks. Compare referral counts from Eagle Eye with total requests if aggregate reports are available. The preview stores no traffic attribution, so it cannot identify which link produced a signup.

## Evidence behind the homepage

The four figures refer to different experiments. Their source reports under the Rift engine’s `experiments/` directory are `scale_latency/REPORT.md`, `trace_reconciliation_lab_v2/REPORT.md`, `billing_migration_pilot/REPORT.md` and `billing_cutover_study/REPORT.md`. The 1–10B range describes the planned bundle. The verified local handoff pilot used Qwen3 1.7B as documented in `agent_handoff_pilot/README.md`.
