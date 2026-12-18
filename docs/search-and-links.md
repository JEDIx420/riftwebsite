# How people find Rift

Updated 17 December 2026

Use [rift.lt](https://rift.lt/) for canonical and public links. The same Cloudflare Worker also serves `www.rift.lt` and the [workers.dev address](https://rift.rhelo-bible.workers.dev/).

## Match the page to the question

| Visitor question | Main destination | Next step |
| --- | --- | --- |
| Can I sign off on yesterday’s payouts? | `/#payout` | Test the fee rule, then open `/solutions/payments/` |
| How do I reconcile a split deposit? | `/insights/reconcile-payouts-to-bank-deposits/` | Download the practice worksheet and check all six batches |
| What happens after a corrected file arrives? | `/product/#review-history` | Follow the review and the replacement file |
| What does agentic reconciliation do? | `/agentic-reconciliation/` | Compare the fee rule on two gaps and all six payouts, then inspect the controlled study |
| Can a cloud model see payment details? | `/security/#model-access` | Review per-question consent and optional PGDS categories before a pilot |
| Can we try a payment pilot? | `/licensing/#pricing` | Explain the two-export scope and use `/contact/?intent=payments` |
| Can we verify large datasets on our own infrastructure? | `/benchmarks/#billion` | Inspect the laptop comparison and workload limits |
| How does Rift find missing or changed records? | `/product/#workflow` | Choose a scenario at `/solutions/` |
| Did the data survive a warehouse migration? | `/solutions/data-engineering/` | Inspect the $441 conversion error, then try `/reconciliation-lab/#benchmark` |
| Did a new billing system drop a credit? | `/solutions/billing/` | See the migration study at `/benchmarks/#migration` |
| Why do fees differ when totals agree? | `/#how-it-works` | Correct, sign and reopen the browser sample |
| What did the laptop test establish? | `/insights/billion-records-on-a-laptop/` | Check the workload, baselines and limitations at `/benchmarks/#methodology` |
| What work repeats when one file changes? | `/reconciliation-lab/#incremental` | Compare the simulation with native measurements at `/benchmarks/#recheck` |
| How do we run this in our pipeline? | `/developers/#manifest` | Download the sample, save a checkpoint at `#checkpoint` and handle exit codes at `#pipeline` |
| Where do reports and saved results live? | `/security/#checkpoint` | Review report access and storage controls |
| Can we evaluate a real workload? | `/contact/?intent=evaluation` | Describe the data volume, systems and current checks. Leave out confidential records. |

Keep the 11 main solution URLs and both related export examples. The navigation highlights `financeCases` from `src/content/useCases.ts`. The sitemap includes all cases and each field note in `src/content/articles.ts`. Preserve earlier article slugs, lab fragments and benchmark anchors. Use the same page title and description for search and sharing. Keep the homepage SoftwareApplication data and `public/llms.txt` aligned with the public pages.

## Existing links from Eagle Eye

The 14 December 2026 public HTML review recorded five links from three pages on one domain.

| Source | Rift destinations |
| --- | --- |
| [Rift overview](https://eagleeyesystems.in/rift) | `/`, `/product/`, `/developers/` |
| [Product catalog](https://eagleeyesystems.in/products) | `/` |
| [Showcase](https://eagleeyesystems.in/showcase) | `/` |

Preserve these paths and the footer links to Eagle Eye and its [calculators](https://eagleeyesystems.in/tools). For a future update to the Eagle Eye overview, propose the [laptop study](https://rift.lt/insights/billion-records-on-a-laptop/) and [downloadable developer example](https://rift.lt/developers/#manifest). Verify the destinations after launch before changing any referring site.

## Evidence behind the site

Use the following source files in the Rift engineering checkout for editorial verification. Public pages should link to the published methodology and examples. Keep private repository addresses out of site content.

### Billion-record laptop test

Use `experiments/billion/` at revision `aaa0fe8a`. Read `README.md`, `measurements.json`, `checks.json` and `validation.txt`. The site’s comparison table lives in `src/app/benchmarks/results.ts`.

- Each side contained one billion synthetic billing records. The 300 Parquet files held 64 GB of logical values compressed to 3.43 GB. Inputs were mostly ordered numeric records with sparse changes. The Apple M4 laptop had 16 GB of memory and warm filesystem caches.
- The initial comparison found 3,000 modified, 100 missing and 100 extra records. Both pipelines saved reusable results. Median elapsed times were 3.263 seconds for Rift and 3.367 for the checkpointed DuckDB pipeline. CPU time was 15.68 versus 31.145 CPU seconds. The 49.7% reduction describes CPU time on this workload. Standalone DuckDB SQL finished a full scan in 3.111 seconds without saving a checkpoint.
- After one file changed, both pipelines read all inputs. Rift reused 99 of 100 groups. The median recheck took 303 ms for Rift and 488 ms for the DuckDB pipeline. DuckDB used less peak memory during the recheck. Overlapping ID ranges can require a full comparison. Measure costs on the prospective customer’s workload before discussing savings.
- The 580 passing workspace tests are a separate engineering validation count. Keep them distinct from the 3,200 findings and four timed rounds.

### Developer examples and earlier studies

- `public/examples/manifest/` holds the ZIP and the native reports `first.json`, `repeat.json` and `changed.json`. The first run compares two groups. The unchanged repeat reuses both. The replacement reuses one and flags `amount_cents` on line 202.
- The two-file usage example is separate. Run `build.sql` with DuckDB from `public/examples/usage/` to rebuild the Parquet files from `lines.json`. Regenerate `report.json` using the guide’s single-pair command. Expect changed customer IDs on lines 102 and 103.
- For the ten-file test, check `src/content/deliveryStudy.ts` against `experiments/parquet_release/evidence/`, including `controls.json`, `customer-0.json` through `customer-9.json` and `frontier/regression/runs.json`. Each pair contained ten million rows per side. Customers 0–3 matched. Counts for 4–9 were 100, 100, 200, 100, 200 and 100. All ten totals matched despite 800 differences. `PLAN.md` and `BUSINESS.md` in the parent experiment folder describe the original delivery scenario. A comparison cannot detect a mistake shared by both inputs.
- Keep the shuffled pricing experiment in `experiments/billion/shuffled/README.md` and later timing study in `experiments/billion/frontier/README.md` separate from the initial laptop benchmark. A pattern that fits the records still needs business approval.
- Billing evidence comes from `experiments/billing_migration_pilot/REPORT.md` and `experiments/billing_cutover_study/REPORT.md`. Earlier agent work is covered in `experiments/agent_handoff_pilot/README.md`. Present these as distinct studies.

## Release checks

1. Build the preview and run the [README checks](../README.md#checks). Check the lab’s four links above on desktop and mobile. Confirm browser demonstrations and native measurements are clearly distinguished.
2. Verify each public URL in `public/llms.txt` against the preview, including fragments. Check canonical links, distinct titles, sharing descriptions, the sample ZIP and the two-file downloads.
3. After an approved release, verify the public [sitemap](https://rift.lt/sitemap.xml), [robots file](https://rift.lt/robots.txt), [site index](https://rift.lt/llms.txt) and sample links. Review search queries and referral traffic by landing page, observing the [analytics consent rules](../README.md#consent-and-analytics).
