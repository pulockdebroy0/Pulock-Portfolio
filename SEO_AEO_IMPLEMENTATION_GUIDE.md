# SEO, AEO & GEO Implementation Report

**Audit date:** 5 December 2026
**Production site:** [https://pulockdebroy.com](https://pulockdebroy.com)
**Production project:** `portfolio-website-2002`
**Latest deployment:** `dpl_2CtcsUWt1S98hQ9qhUoK1nd6Bizm` — Ready, Production

## Executive summary

The requested updates are live on the custom domain. The final production HTML has the corrected title, description, canonical URL, factual profile copy, page-scoped structured data, crawler rules, and a three-URL sitemap. Media detail routes have been removed in favor of an accessible lightbox on `/media`; all three stored media records and their Blob images remain available. The site's schema, routes, redirects, headers, and browser behavior were checked against production after deployment.

The deployment error shown in the supplied Vercel screenshot belongs to a separate `pulock-portfolio` project. `pulockdebroy.com` is mapped to `portfolio-website-2002`; that is the project deployed and verified here. The separate project was not changed.

## A. Baseline findings and claim audit

- The production domain was serving an older build than the working branch. The screenshot's failing project did not own the custom domain.
- The prior live copy included `100% Client satisfaction` and `12+ Tech Stack Mastery`; neither was supported by verified evidence, so both were removed. The old `5+ years` phrasing was replaced by the more precise “professional web-development work dates back to 2019” / “Since 2019.”
- `15+ Team members led` remains because it was already an explicit leadership claim in the supplied portfolio content. It is not presented as a project count. Please verify that the number is still accurate before relying on it in sales materials; it was not independently audited outside the existing profile.
- The final public homepage contains no `20+ Projects delivered`, `50+ Projects Completed`, `100% Client satisfaction`, `12+ Tech Stack Mastery`, government-registration claim, or old logo URL. The `5+` substring check only matched the end of `15+`; no standalone `5+ years` claim remains.
- At audit time, the production portfolio and publication APIs returned zero records. No case studies, client outcomes, publications, or project counts were invented. The media API returned three records; all three image URLs returned HTTP 200.
- `https://ravenence.com/logo.png` resolves to 404 after the canonical-host redirect. Structured data now uses `https://www.ravenence.com/icon-512.png`, which returns HTTP 200.

## B. Implemented technical and content changes

### Search metadata and canonical URLs

- Set the home title to **“Pulock Deb Roy | Technology Entrepreneur, Co-Founder & CMO.”**
- Added a concise, fact-based meta description and aligned the Open Graph title/description; Twitter uses `summary_large_image`.
- Set the document language to English and made the preferred origin `https://pulockdebroy.com`.
- Verified `www.pulockdebroy.com` permanently redirects to the apex domain. HTTP also redirects to HTTPS; `/media/` normalizes to `/media`.
- Kept the existing `/media` and `/license` public pages and their route-specific titles/canonicals.

### Structured data

The shared layout now contains the canonical `Person`, `Organization`, and `WebSite` entities. Page-specific schema is emitted only by the corresponding page, preventing homepage FAQ/Profile markup from appearing on unrelated routes.

| Production route | JSON-LD entities verified | Parse errors |
|---|---|---:|
| `/` | `Person`, `Organization`, `WebSite`, `WebPage`, `ProfilePage`, `FAQPage` — one of each | 0 |
| `/media` | `Person`, `Organization`, `WebSite`, `CollectionPage` — one of each; no FAQ/ProfilePage | 0 |
| `/license` | `Person`, `Organization`, `WebSite`, `WebPage` — one of each; no FAQ/ProfilePage | 0 |

The Ravenence organization description is identical in its `Organization` schema and the relevant homepage FAQ answer: “Ravenence rebuilds business websites around the questions customers ask Google and AI, then keeps publishing answers and tracks how often each client is found and named.” The organization logo points to the working icon URL. No duplicate Organization or Person node was found on any checked route.

### Crawling, indexing, and AI discovery

- `/robots.txt` returns HTTP 200. It allows public crawling, specifically lists Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, and user-initiated ChatGPT/Perplexity/Claude agents, and disallows `/admin` and `/api`.
- No training-crawler disallow was added. Unlisted training agents continue to inherit the wildcard rule; this was intentionally left unchanged.
- `/sitemap.xml` returns valid XML with exactly three canonical URLs: `/`, `/media`, and `/license`. It contains no media-detail URLs. No `lastModified` values were fabricated where a reliable content timestamp was unavailable.
- `/llms.txt` and `/gpt-index.md` both return HTTP 200 and describe the same public profile, company description, and public pages.
- Important page content is present in the initial server-rendered HTML; this was confirmed from the production page and browser snapshot.

### Media, accessibility, and images

- Removed `/media/[slug]` and its detail-page links; old detail URLs now return HTTP 404 and are absent from the sitemap.
- Kept the main media page as the single public gallery. Each of the three stored media items opens in a keyboard-accessible dialog with its title, descriptive text, and alt text. Opening the dialog does not change the URL; the close control returns to the gallery.
- The admin media page and its API routes remain. Unauthenticated `/admin/media` redirects to `/admin/login`; no destructive edit/delete test was performed.
- No database rows or Blob objects were deleted. All three records and image files were checked after deployment.
- Enabled Next Image optimization for the approved Blob host; browser inspection confirmed an optimized `/_next/image` response.

### Deployment, headers, and analytics

- Renamed the Next.js middleware entry point to `proxy.ts` for Next.js 16 compatibility.
- Production responses include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security: max-age=63072000`, `X-Frame-Options: DENY`, and `Permissions-Policy: geolocation=(), microphone=(), camera=()`.
- No Content-Security-Policy header is currently configured; the other baseline headers above are present.
- Vercel Analytics and Speed Insights are rendered by the root layout. Contact actions track `contact_email_click`, `contact_whatsapp_click`, `contact_linkedin_click`, and `contact_facebook_click`; successful form submission tracks `contact_form_success`.
- Google Search Console and Bing Webmaster Tools properties are not connected or verified by this deployment. No GA4 property was configured.

## C. Production and build verification

| Check | Result |
|---|---|
| Final Vercel production deployment | Ready; aliased to `https://pulockdebroy.com` |
| `pnpm run build` | Passed; TypeScript and Next.js production build completed |
| Frozen lockfile install | Passed earlier in this task; no dependency changes were needed |
| `git diff --check` | Passed |
| `pnpm run lint` | Not runnable: the existing script calls `eslint`, but ESLint and an ESLint config are absent (`eslint: command not found`). This is a tooling gap, not a lint pass. |
| Home page | HTTP 200; title, description, canonical, robots meta, Open Graph, Twitter card, and language verified |
| Canonical redirects | `www` → apex: 308; HTTP → HTTPS: 308; `/media/` → `/media`: 308 |
| `robots.txt` / `sitemap.xml` | HTTP 200; expected content types and rules |
| Removed media detail URL | HTTP 404 |
| Admin protection | `/admin/media` redirects to the sign-in page when unauthenticated |
| In-page links | No broken section anchors; placeholder `href="#"` brand link fixed to `/` and rechecked live |
| Lightbox | Opens and closes without changing `/media`; accessible dialog and image alt text confirmed |
| Media data | 3 records retained; all 3 Blob images returned HTTP 200 |

### Browser lab measurements

Measured on the production homepage with `agent-browser`; these are controlled lab runs, not field/CrUX data. INP was not measured because the vitals run did not include an interaction.

| Viewport | FCP | LCP | CLS | TTFB |
|---|---:|---:|---:|---:|
| Mobile, 390 × 844 | 312 ms | 812 ms | 0.00 | 4.9 ms |
| Desktop, 1280 × 800 | 332 ms | 820 ms | 0.00 | 3.4 ms |

## D. Content architecture and international search opportunities

The site remains an English-language, single-page professional profile with section anchors, plus the media and licensing pages. There is not enough verified project or publication material in production to create credible case-study or editorial pages yet. No country-specific landing pages or `hreflang` set was added: the business is based in Sylhet, Bangladesh, and the contact copy accurately invites remote enquiries without implying offices in target markets.

The following are **qualitative search-intent seeds**, not measured-volume or ranking claims:

| Market | Commercial intent themes | Content direction if supported by real examples |
|---|---|---|
| UK | SME workflow automation, CRM integrations, custom web apps | A real workflow case study with the problem, implementation, and measured result |
| United States | AI workflow automation, business process software, lead-qualification workflows | A practical guide or case study showing the human review and operational safeguards |
| Canada | CRM/workflow integration, custom business software, SME automation | A comparison of integration options based on an actual client/project |
| Australia | Business process automation, AI integrations, custom web applications | A project write-up with the business context and implementation details |

Cross-market query seeds: “AI automation for small business workflows,” “CRM integration and workflow automation,” “custom web app for business operations,” and “AI-assisted lead qualification.” Validate demand in Search Console/Bing and a keyword tool before building pages. Do not publish near-duplicate country pages or claim local presence without evidence.

## E. Manual Search Console and Bing submission

These steps require the site owner’s accounts; they were not completed from this environment.

1. Add `pulockdebroy.com` as a **Domain property** in Google Search Console and complete DNS verification at the domain’s DNS provider.
2. Submit `https://pulockdebroy.com/sitemap.xml` in **Sitemaps**. Use URL Inspection on `/`, `/media`, and `/license`; confirm Google-selected canonicals and request indexing where appropriate.
3. After data begins accumulating, review Search results by query, page, country, and device. Use the Web search type for available AI-feature traffic; inclusion/citations are not guaranteed.
4. Add or import the site in Bing Webmaster Tools, verify ownership, submit the same sitemap, inspect the public URLs, and review Search Performance / AI Performance when data is available.
5. Treat Vercel Analytics and Speed Insights as product analytics/performance tools, not substitutes for Search Console or Bing indexing reports.

## F. Prioritized 90-day roadmap

### Days 1–14: establish measurement

- Verify Search Console and Bing Webmaster ownership and sitemap ingestion.
- Record baseline queries, impressions, clicks, target countries, landing pages, and contact conversion events.
- Confirm the retained `15+ team members led` claim with the owner before reusing it elsewhere.

### Days 15–30: publish evidence, not volume

- Add only projects the owner can substantiate. For each, capture the business problem, Pulock’s role, shipped work, dates, and outcomes the client permits publishing.
- Add publication/research entries only when citation details and public sources are available.

### Days 31–60: answer high-intent questions

- Use real support/sales questions to expand the existing FAQ or create a focused service page when it contains unique, useful material.
- Add implementation details, limitations, and examples; use author/review dates only when accurate.
- Avoid templated country pages and unsubstantiated performance claims.

### Days 61–90: measure and refine

- Expand pages and topics that earn relevant impressions and qualified enquiries; consolidate pages that overlap or fail to serve a distinct intent.
- Review Core Web Vitals and image delivery with field data as it becomes available.
- Recheck entity consistency across the portfolio and Ravenence’s official profile; update schema when the underlying public facts change.

## G. Files changed in this implementation

- `app/layout.tsx`, `app/page.tsx`, `app/license/page.tsx`, `app/media/page.tsx`, `app/sitemap.ts`, `app/manifest.ts`
- Removed `app/media/[slug]/page.tsx`; removed the stale media-detail navigation from `app/admin/media/page.tsx`
- `components/hero-section.tsx`, `components/about-section.tsx`, `components/story-section.tsx`, `components/portfolio-section.tsx`, `components/media-gallery.tsx`, `components/navbar.tsx`
- Renamed `middleware.ts` to `proxy.ts`; updated `next.config.mjs`
- `public/llms.txt`, `public/gpt-index.md`
- `SEO_AEO_IMPLEMENTATION_GUIDE.md` (this report)

No database migrations, media deletion, or dependency additions were required.

## References

- [Google Search guidance on AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search Console: submit a sitemap](https://support.google.com/webmasters/answer/7451001)
- [Bing Webmaster Tools](https://www.bing.com/webmasters/)
- [Bing Webmaster Tools AI Performance](https://www.bing.com/webmasters/aiperformance)
- [Ravenence official profile](https://www.ravenence.com/team/pulock-deb-roy)

**Expectation setting:** Correct technical signals improve crawlability and clarity; they do not guarantee rankings, knowledge-panel display, or AI citations. Search-engine indexing and performance data must be reviewed in the verified owner accounts over time.
