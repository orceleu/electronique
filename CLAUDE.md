# CLAUDE.md

CircuitSkill main site, https://www.circuitskill.com: Next.js 16, Firebase sign-in, Stripe, Tailwind 3. All the code is in `my-app/`. The user (Djovany Levasseur) writes in French: answer in short, plain French.

**Update this file whenever a status below changes.**

## Two different projects: do not mix them up

- **This repo**: `orceleu/electronique` = the main site. It belongs to the user's partner, Orcel Euler; the user can push but is not an administrator. The Vercel project and the domain are not in the user's Vercel account.
- **The store**: `skywalker2k17/cs` (named `circuitskill-store` until 2026-12-30), folder `cs` on the PC, https://circuitskill-store.vercel.app. Another Claude session looks after it: do not touch it from here.
- Before any commit or deployment, check `git remote -v` and the site really online.
- **A push by the user does not put the site online**: on 2026-12-30 Vercel answered "Deployment was blocked" (project `orceleus-projects/circuitskills`) for commit bb3f0fd, the first ones not made by Orcel. Reason, confirmed by Vercel's email the same day: the user is not a member of Orcel's Vercel team (free plan), and a private repo then only deploys its owner's commits. Free solution, for each release: Orcel runs `git pull`, `git commit --allow-empty -m "deploy"`, `git push`. Do not make the repo public, and no paid plan without the user's decision. Never commit under Orcel's name. After each push, check `gh api repos/orceleu/electronique/commits/main/status` and the live site.
- `git pull` before working: Orcel works here too.

## Status on 2026-12-30 (read from the code and the live pages)

- **All 56 languages** (since 2026-12-30) on 36 pages: `/`, `/calculators`, `/components` and the 33 calculators (`/calc/…`), plus the header, footer, sign-in window and pop-ups. The other pages are still in English. Translated by Claude, not checked by native speakers.
- Language picker with a search bar in the header, and plain language links in the footer.
- Done on 2026-12-30: hreflang, `x-default`, canonicals; titles for the 14 calculators and `/tutor` that had none; `noindex` on auth, download, overview, uploadschematics, offre; sitemap with language alternates and without dead addresses; robots and image sitemap on `www`; calculator and component cards are real links.
- Calculators (2026-12-30): title and description of each one in `app/lib/calc-pages.ts`; `app/views/CalcFrame.tsx` prints the JSON-LD (`WebApplication`, `BreadcrumbList`); one `<h1>` per page.
- **Component pages** (23 of the 24, without op-amp): one Markdown file per page and language in `app/content/components/<code>/<slug>.md` (header: title, description, image), shown by `app/views/ComponentPage.tsx`. 12 languages: `COMPONENT_LANGS` in `languages.ts`. The 44 others are to come. The English had serious technical errors (wrong pinouts of TL494, TDA2822 and LM3886, checked on the web), corrected on 2026-12-30 in every language.
- Still to do: the op-amp page in other languages; real change dates in the sitemap; JSON-LD on courses; `/contact` and `/schematic/[slug]` have no title.
- **Consent for Europe: pushed (bb3f0fd), tested locally, not online yet** (deployment blocked, see above). GA4 (`G-PGV109QGSL`), the Meta pixel and the server events (`/api/meta/capi`) wait for it.
- `Purchase` was missing from the event lists of `meta-tracking.ts` and of the `/api/meta/capi` route, so our server refused purchases (400): added on 2026-12-30 with the user's agreement, not checked with a real purchase. `npm run lint` does not work (ESLint configuration).
- AdSense: `ads.txt` is online and components exist, but no page uses them.

## To settle first

The user confirmed on 2026-12-30 that these changes are agreed. Still to find out: Who has access to Vercel, the domain's DNS, Search Console, GA4 and Meta. Look for what already exists before creating anything.

## Languages: 56, same list as StockEasy and ExpiTracker

URL code, which is also the `hreflang` and `<html lang>` value:

`en` (default), `fr`, `es`, `pt`, `ar`, `tr`, `de`, `id`, `ru`, `hi`, `sw`, `bn`, `ur`, `vi`, `th`, `ja`, `ko`, `am`, `ms`, `fil`, `it`, `pl`, `ro`, `nl`, `bg`, `hr`, `cs`, `da`, `el`, `et`, `fi`, `hu`, `is`, `lv`, `lt`, `nb`, `sk`, `sl`, `sv`, `sq`, `hy`, `az`, `km`, `zh-Hans`, `zh-Hant`, `ka`, `fa`, `he`, `lo`, `mn`, `my`, `ne`, `mk`, `sr`, `si`, `uk`

- Three codes differ from the apps: `no` → `nb`, `zh` → `zh-Hans`, `zh_TW` → `zh-Hant`. Play Store codes (`iw-IL`, `zh-CN`…) are not used here.
- Right-to-left: `ar`, `ur`, `fa`, `he`.
- Left out by the user's decision: Haitian Creole, Uzbek, Turkmen.

### How it works in the code

- English pages are in `app/(en)/`, translated ones in `app/(intl)/[lang]/`. Both show the same component from `app/views/`. There is no `app/layout.tsx`: the common frame is `app/RootShell.tsx`; unknown addresses use `app/global-not-found.tsx`.
- The English text is the key: `t("Text")` (`useI18n()` in the browser, `getI18n(lang)` on the server), `msg("Text")` for a constant translated later, `rich()` for `<0>bold</0>` parts. Dictionaries: `app/i18n/locales/<code>.json`. Changing an English text means changing its key in every file.
- Internal links: `href("/calculators")` gives the address in the current language if that page is translated.
- `node scripts/i18n-check.mjs` finds missing or unused texts, lost variables and titles that are too long; `--list` prints the English texts. Run it before every commit.
- **Add a language**: create its JSON file, add its code to `READY` in `app/i18n/languages.ts`, its locale to `ogLocale` in `app/i18n/server.ts`, its row in `app/lib/consent-texts.ts` if missing, then run the check.
- **Calculators**: `app/(intl)/[lang]/calc/[slug]/page.tsx` shows the English page of `app/(en)/calc/<slug>/` in the language. A new calculator needs its route in `app/lib/item-routes.ts`, its texts in `calc-pages.ts`, a `layout.tsx` like the others, and a line in that `[slug]` page.
- **Component pages**: follow `app/content/components/RULES.md`, run `node scripts/components-check.mjs`, then add the code to `COMPONENT_LANGS`. When the English changes, change every language.
- **Page weight**: the browser only receives the texts listed in `app/i18n/client-keys.json` (common ones + those of the calculator shown). After adding or changing a text, run `node scripts/i18n-check.mjs --write`.
- **Translate a page**: move its content to `app/views/` with `pageMetadata()`, add the page under `(intl)/[lang]/`, add its path to `TRANSLATED_PATHS` (`languagesOf(path)` gives the languages of a page). `scripts/i18n-wrap.mjs` wraps most texts in `t()`; read the result.

## SEO: one version per language, not per country

The apps target 178 countries on Google Play. A website has no country list: it is reachable everywhere, and Google matches people by language. So:

- **56 language versions cover the 178 countries.** Do not create country pages (`fr-FR`, `fr-HT`, `fr-CA`…): price and content would be the same, so they would be duplicates. Add a country version only if something real differs (currency, offer, law).

**URLs**: English keeps its present addresses, so nothing already in Google is lost; the others get a folder: `/fr`, `/fr/calc/ohms-law`. Slugs stay in English. 129 pages × 56 = 7,224 addresses: split the sitemap by language, and add a page's translations only when they are complete. Checkout, account and private pages stay `noindex` and out of the sitemap.

**Every indexable page needs**
- its own title (about 60 characters) and description (about 155) in its language;
- a canonical pointing to itself, never to the English page;
- `hreflang` links to all 56 versions including itself, plus `x-default` = English. They must be reciprocal, otherwise Google ignores them;
- the right `<html lang>` and `dir`;
- translated Open Graph title, description and image;
- JSON-LD that matches the page: `WebApplication` for calculators, `Course` for courses, `BreadcrumbList`. No rating markup without real, visible reviews of that item.

**Site-wide**
- Language alternates in `app/sitemap.ts`. Use the real last change as `lastModified`.
- Visible language picker with real links, so Google and visitors can reach every version.
- **No automatic redirect by IP or browser language**: Googlebot mostly crawls from the USA and would miss the other versions. A small dismissible suggestion is fine.
- One constant for the site address (`WEBSITE_URL` in `app/constKey/constKey.ts` today).
- Pages stay static (`generateStaticParams`).

**Texts: same method as the Play Store listings**
- Adapt, do not translate word for word: title and description use the words people really type in that language ("simulateur de circuit", "calculadora de resistencias"). Check them with a search in that language.
- Translate the whole page. An English page with a translated title is a duplicate, and masses of thin automatic pages can be treated as spam by Google.
- Pages in order: home, calculators, components, courses, then schematics. Languages in waves, all strings complete for each: first `en fr es pt de it ar hi id ru tr ja`, look at Search Console, then the others. All 56 remain the goal.
- Texts written by Claude are not checked by native speakers. Least sure: Burmese, Khmer, Lao, Sinhala, Mongolian.
- Never invent reviews, user numbers or features. Formulas, units and component names must stay exact.

**In the code**
- One file per language in `locales/`, and a test or script that fails if a key is missing, a variable is lost, a title is too long, or an `hreflang` is not reciprocal.
- Texts are written inside the pages today: move them to the locale files page by page. A `[lang]` folder must not break the present English addresses, the API routes or the Stripe and Firebase return addresses.
- Right-to-left: Tailwind 3 logical classes (`ms-`, `pe-`, `start-`, `text-start`), arrows flipped, no `tracking-*` in Arabic script. Schematics, prices and code stay left-to-right.
- Stripe Checkout: pass `locale` when Stripe supports the language, otherwise `auto`.
- Fonts: check Burmese, Khmer, Lao, Sinhala, Amharic, Georgian and Armenian on screen.
- Long languages (German, Finnish, Greek) overflow buttons first: look at a phone-width screenshot of every language.
- Next.js 16 differs from older versions: read its own documentation first.

## Consent for Europe

**Built on 2026-12-30:**
- `app/lib/consent-rules.ts`: countries, cookie `cs_consent` (6 months), rule shared by browser and server. Change `VERSION` to ask everyone again, for example when a tracker is added.
- `app/lib/consent.ts`: state and Google Consent Mode. `app/clientComponent/ConsentManager.tsx` is the **only** place that may load a tracker: never put one back in `layout.tsx`.
- `app/clientComponent/ConsentBanner.tsx`, texts in `app/lib/consent-texts.ts` (56 languages: the page language on translated pages, else the browser language; not checked by native speakers). "Cookie choices" is in the footer.
- `/api/consent-region` gives the visitor's region; `/api/meta/capi` answers 204 and sends nothing without consent.
- Local build: `npm run build` needs dummy values for `PRIVATE_STRIPE_SECRET_KEY`, `RESEND_API_KEY`, `GEMINI_API_KEY`, `DEEPSEEK_API_KEY` and `WEBHOOK_SECRET`. To test a country, send the header `x-vercel-ip-country`, and block Google and Meta addresses so that no test visit is counted.

**Rules to keep:**

Applies to the EEA (EU, Iceland, Liechtenstein, Norway), the United Kingdom and Switzerland. AdMob's UMP form, used in the apps, is for apps only: the site needs its own.

- **Before consent, no Google script and no statistics cookie.** Load GA4 and the Meta pixel only after "Accept", and block `/api/meta/capi` on the server too: hiding the pixel in the browser is not enough.
- Banner with "Accept" and "Refuse" equally visible, nothing pre-ticked, link to the privacy policy, translated in the 56 languages and right-to-left where needed.
- A "Cookie choices" link in the footer reopens it: withdrawing must be as easy as accepting. Remember a refusal and do not ask again on each page.
- Google Consent Mode v2: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`, all `denied` by default there. The Meta pixel is advertising: ask for statistics and advertising separately, or name both clearly.
- Country comes from Vercel's `x-vercel-ip-country` header, read by a small endpoint so pages stay static. Country unknown: treat as Europe. Elsewhere: no banner, statistics on, as in the apps.
- If AdSense is ever added, Google requires a certified consent platform in these countries (for example its own "Privacy & messaging"): this banner would not be enough.
- Stripe's payment page sets its own necessary cookies: no consent needed, but mention it in the privacy policy.
- Never send names, emails or payment session IDs to GA4. The Meta code can send an email or phone number in hashed form: that is still personal data, so only after consent.
- Check that `/privacy` covers GA4, Meta, Stripe, Firebase and the AI tutor, and update it with the banner.
- Selling to European consumers also needs terms of sale, seller identity, a refund/withdrawal rule for digital products, and VAT. Ask the user; do not invent any of it.

## Full setup, in this order

1. Done: consent banner.
2. SEO corrections on the English pages (titles, canonicals, sitemap, robots, JSON-LD).
3. Languages, in waves.
4. **Search Console**: look for an existing property first; a domain property needs a DNS record. Send the sitemap; follow "Pages" and "Rich results". (Google removed its hreflang report: rely on our own test.)
5. **GA4**: keep the existing property. Key events: sign-up, checkout started, purchase. Link it to Search Console.
6. **Bing Webmaster Tools** (imports from Search Console), IndexNow (route already in the code); Yandex and Naver for Russian and Korean if useful.
7. PageSpeed on a phone, and a sharing preview test.

Ask the user before creating any account or property, changing DNS, pushing, or paying for anything. The user types passwords and codes.
