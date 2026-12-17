# Website Project: cPanel Static Site + Vercel (Next.js + Sanity)

> Never put passwords, tokens or API keys in this file or anywhere in the repo.

## Current setup

- `pusatperfilman.com` currently serves the live cPanel/Rumahweb site.
- The Sanity-backed Sinematek Next.js site is deployed at `website-sinematek.vercel.app` and is prepared for `sinematek.pusatperfilman.com`.
- The separate Film/People search Next.js app is deployed at `searchsinematek.vercel.app` and is prepared for `search.pusatperfilman.com`. It uses Supabase as its source. Poster search is not available yet.
- Sanity is the content source for Berita, Artikel, Pendidikan, and organization profiles. Supabase is the source for Film and People. These are separate systems.
- The local cPanel/PHP site is in this workspace. The Next.js projects are available locally at `C:\website\sinematekWebsite` and `C:\website\website-search-sinematek`.
- The local cPanel homepage and prototype navigation now link to `https://sinematek.pusatperfilman.com/` and `https://search.pusatperfilman.com/`. Upload the updated files to cPanel after the DNS and Vercel custom domains are verified.
- the next.js/vercel site is located in C:\website\sinematekWebsite

## 1. Overview

One public website made of two parts that should feel like **one seamless site**:

| Part | Hosted on | Tech | Purpose |
|---|---|---|---|
| Static site | Rumahweb cPanel server `masamba.iixcp.rumahweb.net` | Plain HTML/CSS/JS (hand-written, replacing an old Sitejet build) | Main static pages |
| Dynamic site | Vercel | Next.js (hand-written) | Articles and dynamic pages |
| CMS | Sanity (Studio) | Sanity Studio, embedded at `/studio` or on its own subdomain | Content editing |

Placeholders used below: `<DOMAIN>` = the production domain (fill in), `<CPANEL_USER>` = cPanel username.

### Architecture decision (status: **TO DECIDE**)

- **Option A1:** Vercel is the front door for `<DOMAIN>`. Next.js `rewrites` (`fallback`) proxy any path it doesn't handle to the static site at `static.<DOMAIN>` on cPanel. Visitors only see `<DOMAIN>`.
- **Option B:** Subdomains. `<DOMAIN>` and `www` stay on cPanel; the Next.js app lives at `app.<DOMAIN>`. Header, footer and styles are shared so it looks unified.
- **Option A2:** Cloudflare in front of both, routing by path.

Security note: separate subdomains isolate the weakest part (shared hosting) from the most sensitive part (Sanity Studio). If using A1 or A2, keep Studio on its own subdomain (e.g. `studio.<DOMAIN>`).

Record the final decision here: `Decision: ____  Date: ____`

## 2. Suggested repo layout

```
/
├─ README.md
├─ CLAUDE.md              # one line: @README.md
├─ static-site/           # deployed to cPanel (public_html or a subdomain's document root)
│  ├─ index.html
│  ├─ assets/
│  └─ .htaccess
├─ web/                   # Next.js app, deployed to Vercel
│  ├─ app/
│  ├─ sanity/             # client, schemas (or a separate /studio folder)
│  └─ .env.local          # NOT committed
├─ shared/
│  └─ design-tokens.css   # colors, fonts, spacing used by BOTH sites
└─ .gitignore
```

Set the Vercel project **Root Directory** to `web/`.

## 3. Accounts and where things live (no secrets here)

| Service | Used for | Notes |
|---|---|---|
| Rumahweb client area | Domain, billing, hosting plan | 2FA on |
| cPanel (`masamba.iixcp.rumahweb.net`, port 2083) | Files, SSL (AutoSSL), DNS Zone Editor, email | 2FA on |
| Vercel | Next.js hosting, env vars | 2FA on |
| Sanity (manage.sanity.io) | Content, API tokens, CORS origins | 2FA on |
| GitHub (or other Git host) | Source code | 2FA on |

Secrets live only in: Vercel environment variables, local `.env.local` (git-ignored), and the CI secret store.

## 4. Local development

```bash
# Next.js app
cd web
npm install
npm run dev            # http://localhost:3000

# Static site (any simple server)
cd static-site
npx serve .            # or: python3 -m http.server 8080
```

Environment variables for `web/.env.local` (names only; values are never committed):

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
SANITY_API_READ_TOKEN=        # read-only, server-side only
PDF_CODE_SECRET=              # random string used to sign PDF codes
UPSTASH_REDIS_REST_URL=       # rate limiting (if used)
UPSTASH_REDIS_REST_TOKEN=
```

Rules: only variables prefixed `NEXT_PUBLIC_` reach the browser. Tokens with write access must never be public.

## 5. Deployment

### Vercel (Next.js)
- Push to the main branch; Vercel builds and deploys automatically.
- Env vars are set in Vercel: Project, Settings, Environment Variables. **Redeploy after changing them.**
- Add the production domain (or `app.<DOMAIN>`) under Settings, Domains.

### cPanel (static site)
Pick one method and note it here: `Method: ____`

1. **cPanel File Manager:** zip `static-site/`, upload, extract into the document root. Simple, manual.
2. **SFTP/FTPS** (e.g. from VS Code or `lftp`): use a dedicated FTP account limited to the target folder.
3. **SSH + rsync** (only if SSH is enabled on the plan; confirm with Rumahweb):
   ```bash
   rsync -avz --delete static-site/ <CPANEL_USER>@masamba.iixcp.rumahweb.net:public_html/
   ```
   Use `--dry-run` first. `--delete` removes remote files that are not in the repo.
4. **GitHub Actions** deploying over SFTP with credentials in repository secrets.

**Always take a cPanel backup (or copy the current `public_html`) before the first overwrite.** Do not publish from Sitejet to this domain any more, because a Sitejet publish can overwrite hand-written files.

## 6. DNS, SSL and email

- DNS is managed wherever the domain's **nameservers** point. Check this first (`nslookup -type=NS <DOMAIN>`). cPanel Zone Editor only works if the nameservers are Rumahweb's.
- Every subdomain needs its own A or CNAME record. A missing record causes AutoSSL to fail with `NXDOMAIN` (seen before for a subdomain of `pusatperfilman.com`). After adding records, run cPanel, SSL/TLS Status, **Run AutoSSL**.
- Do not add an AAAA record unless the server really serves IPv6.
- Vercel subdomain: `CNAME app` pointing to the target Vercel shows (typically `cname.vercel-dns.com`).
- **Never change the MX records** or switch nameservers without recreating all records, or email will stop.
- Remove DNS records that point to deleted services (subdomain takeover risk).

## 7. Design system

The visual design comes from the old third-party (Sitejet) static site, but the **code is rewritten by hand**. Copy the look, not the generated markup.

- Extract from the live site with DevTools (Computed tab): colors, fonts, type scale, spacing, max widths, breakpoints, button/card/header/footer styles.
- Put the values in `shared/design-tokens.css` as CSS variables (and mirror them in `tailwind.config.js` if Tailwind is used). Both sites import this one source.
- Load fonts with `next/font` in Next.js; self-host them on the static site.
- Header, footer and navigation must look identical on both sites; define the nav links once.
- Check the licenses of any template assets, fonts and images before reusing them.

## 8. Content protection (public site, realistic expectations)

Nothing can fully stop copying on a public site. The goal is a speed bump plus a clearly marked official copy.

- **Selection / right-click blocking:** only on sensitive blocks (images, key passages), never on inputs, forms or navigation. One small shared script used by both sites. Use `user-select: none` plus `copy`, `cut`, `contextmenu` and `dragstart` listeners.
- **Do not** attempt to detect DevTools or Reader mode. It is unreliable.
- **Article PDF download** (Next.js route handler `GET /api/articles/[slug]/pdf`, Node runtime):
  - Fetch the article from Sanity server-side; 404 for unknown slugs.
  - Visible diagonal watermark (site name/URL) on every page.
  - Footer on every page: title, canonical URL, last-updated date, verification code, copyright, page number.
  - Verification code: `SK-<random nonce>-<HMAC signature>` where the signature is an HMAC of `slug|updatedAt|nonce` using `PDF_CODE_SECRET`. This lets us verify later that a PDF is ours, without a database.
  - Images: resized to about 1200px wide, watermark baked into the pixels (`sharp`). If SVG text does not render on Vercel (missing fonts), use a PNG logo watermark instead.
  - Video: not embedded. Show the poster image, caption and a link to the online article.
  - Response header `Cache-Control: no-store` (each copy has its own code).
  - Optional later: real digital signature (PAdES) with a trusted certificate. The key must live only in env vars.
- **Rate limiting:**
  - The PDF route (Vercel): Vercel Firewall rules or Upstash `@upstash/ratelimit` (for example 5 PDFs per 10 minutes per IP), return 429 when exceeded.
  - The static site (cPanel): cPanel alone has no real rate limiter. Ask Rumahweb about ModSecurity/LiteSpeed options, or put Cloudflare (free plan) in front. cPanel IP Blocker is manual only.
- **Images on pages:** serve resized/watermarked versions, keep originals private in Sanity.
- **Video:** use signed or expiring URLs or a protected streaming host, plus a visible logo overlay.
- Footer: copyright notice and terms of use that forbid copying.

## 9. Security checklist

- [ ] 2FA on Rumahweb, cPanel, Vercel, Sanity, GitHub
- [ ] No secrets in the repo (check history too); `.env*` in `.gitignore`
- [ ] Sanity tokens: read-only where possible, server-side only; CORS lists only real domains
- [ ] Static site is purely static: no WordPress/PHP apps on this cPanel account
- [ ] PHP and cPanel software kept up to date; AutoSSL working for every hostname
- [ ] Security headers on both sites: HSTS, Content-Security-Policy, `X-Content-Type-Options: nosniff`, `frame-ancestors` (set in `next.config.js` and in `.htaccess`)
- [ ] Sanity Studio requires login; restrict who can be invited
- [ ] Use SFTP/SSH, not plain FTP; dedicated FTP account scoped to the site folder
- [ ] cPanel backups enabled; a copy kept off the server
- [ ] Old unused DNS records removed
- [ ] If a secret was ever shared or committed: **rotate it** (generate a new one, update every place that uses it, revoke the old one). Rotate in this order: cPanel, database users (if any), FTP/email, Sanity tokens, Vercel env vars, GitHub tokens.

## 10. Rules for Claude Code

Do:
- Read this file first. Prefer small, reviewable changes and explain them.
- Keep the Next.js code and the static site visually consistent through `shared/design-tokens.css`.
- Write plain, readable HTML/CSS/JS for the static site (no generated or builder markup).
- Use environment variables for every secret and mention new ones in section 4 (names only).
- Run the build and lint before saying something works. State clearly what was **not** tested.

Do not (without explicit permission):
- Change DNS records, nameservers or MX records.
- Deploy to, delete from or overwrite anything on the cPanel server.
- Run `rsync --delete`, `rm -rf` or any destructive command against the server.
- Commit, print or log secrets, tokens or passwords, or paste them into files.
- Edit anything under a Sitejet export that is meant to be replaced, or re-publish from Sitejet.
- Add third-party scripts, analytics or trackers.
- Weaken security headers, CORS or rate limits to make something work.

When unsure about hosting limits (SSH, ModSecurity, PHP version, Node support on cPanel), say so and ask the user to check with Rumahweb support instead of guessing.

## 11. Open questions / TODO

- [ ] Choose routing option (A1, A2 or B) and record it in section 1
- [ ] Fill in `<DOMAIN>`, `<CPANEL_USER>` and the deploy method in section 5
- [ ] Confirm with Rumahweb: SSH access, ModSecurity/rate-limit options, PHP version, `mod_proxy` (only needed for a cPanel-fronted proxy)
- [ ] Extract design tokens from the old static site into `shared/design-tokens.css`
- [ ] Share the Sanity article schema (body as Portable Text? image and video embed fields?) to finish the PDF route
- [ ] Decide whether the PDFs need a real digital signature or just watermark plus HMAC code
- [ ] Check licenses of template images and fonts