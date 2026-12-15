# Rift website

Explore [Rift](https://rift.lt/), a local AI reconciliation tool from [Eagle Eye Systems](https://eagleeyesystems.in/). The site introduces agentic reconciliation through interactive examples, 11 use cases and seven studies from the engine repository.

## Local preview

Use Node.js 22 and npm. From this directory run

```sh
npm ci
npm run preview
```

Open [the preview](http://127.0.0.1:3000/). This builds the Next.js static export in `out/` and serves it using the local Cloudflare Pages emulator. Use `npm start` to reopen an existing build. For quick layout changes, `npm run dev` starts Next.js on its own. Only the Pages preview runs the access form endpoint.

## Checks

```sh
npm run typecheck
npm test
npm run test:site
```

Run the last command in another terminal with the built preview running on port 3000. It uses Playwright with an installed Chrome browser and axe-core to check the sitemap, local links, page metadata, responsive layouts, accessibility, menus, examples and signup flow. It simulates a failed request and then saves a test address ending in `.invalid` to the local store.

Run `node scripts/check-scroll.mjs` to replay a trackpad flick and verify every homepage stop in both directions, including the 607 × 828 side panel. Use `node scripts/check-scroll.mjs --live` for the same read-only checks on rift.lt.

## Editing the site

- The home page is in `src/app/page.tsx`. Shared typography and layout live in `src/app/globals.css`. Inter and Newsreader load from local font files. The [illustration notes](docs/art-direction.md) include the image paths and prompts.
- Edit scenarios and sample records in `src/content/useCases.ts`. The interactive comparisons run on illustrative records in the browser. The optional fourth value in a row gives the expected value after applying a rule such as a currency unit conversion.
- The [developer example](src/app/developers/page.tsx) uses two CSVs, a schema and a result produced by the Rift CLI, all in `public/examples/`. The site does not accept business file uploads.
- The [test results](src/app/benchmarks/page.tsx) reference the source experiment reports in the engine checkout. Check those reports before changing benchmark figures on the homepage or elsewhere. Write field notes in `src/content/articles.ts`. See the [search and linking plan](docs/search-and-links.md) for cross-site destinations, test sources and launch checks.
- `src/content/site.ts` supplies contact details and the public URL for canonical links, sharing cards, robots and the sitemap. The default is [rift.lt](https://rift.lt/). Set `NEXT_PUBLIC_SITE_URL` at build time if the public domain changes.

## Consent and analytics

The public Rift GA4 ID lives in `src/components/analytics.ts`. The client loads the Google tag only on the two HTTPS production hosts and only after an affirmative choice. The footer reopens Cookie settings. Keep Enhanced Measurement, including browser history and form interactions, and automatic user-provided data collection disabled in this stream. The site sends manual page views on canonical route changes. The access handler must confirm a real save before the site can report `sign_up` for a waitlist request or `generate_lead` for a technical evaluation or general enquiry. Test addresses and investor enquiries are excluded. Use the KV store to reconcile actual requests.

The first field edit with consent sends `lead_form_start` once per form attempt. Focus, mounting and retries do not count as extra starts. This is a funnel step. Only confirmed `sign_up` and `generate_lead` are key events. All three events identify the form with `form_name` (`waitlist` on the homepage or `contact` on the contact page). A sign-up through either form is still a sign-up.

The first consented page view accepts public campaign codes from `campaignCodes` in `src/components/analytics.ts`. For example, `/?utm_source=linkedin&utm_medium=social&utm_campaign=early-access&utm_content=demo` attributes an early access post to LinkedIn. Values outside the lists, duplicate keys, click identifiers and search terms are ignored. The site stores no separate campaign history.

Run `node scripts/check-analytics.mjs` with the loopback preview running. The test simulates production hostnames, intercepts requests locally and checks page views, consent withdrawal, form outcomes and test exclusions without contacting Google or saving a live request.

## Access requests

The local Pages preview and the production Worker share the handler in `functions/api/access.js`. It validates each request and waits for a successful write to the `RIFT_ACCESS` KV binding. The local preview stores requests only on this device under `.wrangler/`.

All production addresses share one waitlist in Cloudflare KV. Check the store directly for new requests. The form sends no email notifications and returns an error when storage is unavailable.

## Production

- The `rift` Cloudflare Worker hosts the site and the access form. [rift.lt](https://rift.lt/) is the canonical address. Its [Worker configuration](deploy/wrangler.jsonc) binds the apex domain, `www.rift.lt` and [workers.dev](https://rift.rhelo-bible.workers.dev/) to the same deployment.
- Manage DNS in Cloudflare. Hostinger is the domain registrar only. The nameservers at the registrar must match the pair Cloudflare assigns to `rift.lt`.
- Run `npm run deploy:worker` to build and publish the site. Use a Wrangler profile with access to the Cloudflare account configured in `deploy/wrangler.jsonc`. Keep the existing KV namespace when updating the Worker.
