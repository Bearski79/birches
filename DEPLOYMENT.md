# Birches Restaurant — Deployment Guide

This guide covers deploying the public website and (optionally) the Sanity Studio used for content updates.

## What you’re deploying

| Piece | What it is | Who uses it |
| --- | --- | --- |
| **Website** | Vite + React static site | Guests |
| **Sanity Studio** | Separate admin app in `/studio` | Staff (menu, hours, banner, socials) |

The live site works **without** Sanity. Until a Sanity project is connected, it uses built-in defaults in `src/content/defaults.ts`.

---

## 1. Prerequisites

- Node.js 20+ recommended  
- A GitHub (or GitLab/Bitbucket) repo for the project (optional but easiest for continuous deploy)  
- Accounts for your host: **Netlify** or **Vercel** (both work)  
- Optional: free [Sanity](https://www.sanity.io/) account for the CMS  

---

## 2. Local build check

From the project root (`E:\Birches` or your clone):

```bash
npm install
npm run check
npm run preview
```

- `check` runs the lint, the tests and the build

- `build` outputs to `dist/`  
- `preview` serves that folder locally so you can smoke-test before deploy  

Studio (optional):

```bash
cd studio
npm install
npm run dev
```

---

## 3. Deploy the website (Netlify)

1. Push this project to GitHub.  
2. In Netlify: **Add new site → Import an existing project**.  
3. Build settings (or rely on `netlify.toml` in the repo):

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Publish directory | `dist` |

   **Important:** Publish must be `dist`, not the repo root. Publishing the root serves `/src/main.tsx` and causes a blank white screen (MIME type error).

4. SPA routing is set in `netlify.toml` and `public/_redirects` so `/menu`, `/contact`, etc. work.

5. Deploy. Attach a custom domain when ready (e.g. `birchesrestaurant.com.au`) and enable HTTPS (Netlify does this automatically).

### Environment variables (Netlify)

Only needed after Sanity is set up:

| Variable | Example | Notes |
| --- | --- | --- |
| `VITE_SANITY_PROJECT_ID` | `abc123xy` | From [sanity.io/manage](https://www.sanity.io/manage) |
| `VITE_SANITY_DATASET` | `production` | Usually `production` |

Add them under **Site settings → Environment variables**, then trigger a new deploy.  
Vite bakes these in at **build time**, so changing them requires a rebuild.

---

## 4. Deploy the website (Vercel)

1. Import the repo in Vercel.  
2. Framework preset can be **Vite**, or leave automatic.  
3. Settings:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Output directory | `dist` |

4. `vercel.json` in the repo root already rewrites all routes to `index.html` for SPA support.  
5. Add the same `VITE_SANITY_*` env vars if using Sanity, then redeploy.

---

## 5. Connect Sanity (optional, for staff editing)

### Create the project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a project (e.g. “Birches”).  
2. Copy the **Project ID**.  
3. Create env files (do not commit secrets; `.env` is gitignored):

**Root `.env` (website):**

```env
VITE_SANITY_PROJECT_ID=yourProjectId
VITE_SANITY_DATASET=production
```

**`studio/.env` (admin):**

```env
SANITY_STUDIO_PROJECT_ID=yourProjectId
SANITY_STUDIO_DATASET=production
```

Use the same IDs as in `.env.example` / `studio/.env.example`.

### CORS

In Sanity manage → API → CORS origins, add:

- `http://localhost:5173` (local Vite)  
- Your production site URL, e.g. `https://www.birchesrestaurant.com.au`  

Allow credentials if prompted.

### Seed initial content

From `studio/`:

```bash
npx sanity dataset import seed/initialContent.ndjson production
```

This loads current menu, hours, contact, social defaults and page text so staff aren’t starting from a blank CMS. If the dataset already has content, add `--missing` to load only what isn't there yet (for example the new Page text) without overwriting staff edits.

### Run Studio locally

```bash
npm run studio
```

Open the URL Terminal prints (usually `http://localhost:3333`).  
Edit **Site settings**, **Menu** and **Page text**, then publish.

### Deploy Studio for staff

From the repo root:

```bash
npm run studio:deploy
```

Or from `studio/`:

```bash
npm run deploy
```

Sanity hosts the Studio (e.g. `https://your-studio-name.sanity.studio`).  
Bookmark that for staff — it is **not** a `/admin` page on the public site.

Invite editors in Sanity manage (email invites / roles).

---

## 6. What staff can change in Studio

- Phone, email, address, map link  
- Opening hours  
- Holiday / alert **banner** (on/off, message, optional start/end dates)  
- Facebook, Instagram, hashtag  
- Contact form booking note  
- Full menu (sections, dishes, prices, dietary tags)  
- **Page text**: the main headings and paragraphs on Home, About, Menu, Events and Contact  

In Page text, staff can type `{open days}`, `{dinner days}`, `{closed days}`, `{phone}`, `{email}` or `{hashtag}` and the site fills them in from Site settings, so the wording stays right when the hours change. "Mt Mee" is kept on one line automatically. A field left blank shows the built-in wording from `src/content/pageText.json`.

Still in code: button labels, photo captions (alt text), guest quotes, sketch names and the privacy page. If you add a new paragraph to a page, add it to `src/content/pageText.json` too; Studio picks up the new field and its starting wording from there.

---

## 7. Contact form behaviour

The Contact form uses **`mailto:`**. It opens the visitor’s email app with a draft to `inquire@birchesrestaurant.com.au`.  

- **No** special hosting setup  
- **No** server-side email  
- Guest must press Send in their mail app  

For true “submit and email arrives automatically,” add a service later (e.g. Netlify Forms, Formspree) and wire the form to it.

---

## 7a. Security headers, SEO files and images

- `netlify.toml` and `vercel.json` send a Content-Security-Policy and other security headers. If you add a third-party service (analytics, a booking widget, an embedded map), add its domain to the matching CSP directive in **both** files or the browser will block it. Also update `src/pages/Privacy.tsx`, which currently tells visitors the site has no cookies, analytics or trackers.
- `npm run build` runs `scripts/route-html.mjs`, which writes a per-page `index.html` (title, description, share image) and `sitemap.xml`. Page titles and descriptions live in `src/content/pageMeta.json`. If the live domain is not `https://www.birchesrestaurant.com.au`, change `siteUrl` there and in `public/robots.txt` and `index.html`.
- Site images are WebP. Full-size originals are kept in `source-images/` (not deployed). To add a new photo, drop the JPG/PNG into `public/images/` and run `python scripts/optimize-images.py`.
- Photos shown at part width (tiles, galleries) also have smaller copies (`-640`, `-960`, `-1280`) so phones and small tiles download less. They're listed in `scripts/responsive-images.py`; if you replace one of those photos, run `python scripts/optimize-images.py` and then `python scripts/responsive-images.py`. To give a new part-width photo copies, add its name to that list, run the script, and use `responsiveImage(src, sizes)` from `src/content/images.ts` on the `<img>`.
- The pre-built pages and `404.html` come from `src/entry-server.tsx`. Netlify and Vercel serve `404.html` with a real 404 status for unknown addresses.

---

## 8. DNS / custom domain checklist

1. Deploy site on Netlify or Vercel.  
2. Add domain in the host dashboard.  
3. At your domain registrar, point DNS as the host instructs (usually A/CNAME or nameservers).  
4. Wait for SSL to provision.  
5. Update Sanity CORS with the final `https://` URL.  
6. Update any old links (Facebook, Google Business, printed menus) to the new site.

---

## 9. Post-deploy smoke test

- [ ] Home, About, Menu, Events, Contact load  
- [ ] Direct URL `/menu` works (SPA rewrite)  
- [ ] Unknown path shows 404 page  
- [ ] Phone / email / map links work  
- [ ] Facebook / Instagram icons open correctly  
- [ ] Contact form opens a mail draft (on a device with a mail client)  
- [ ] Hours match the confirmed schedule  
- [ ] If Sanity is live: change a menu price in Studio → refresh site and confirm update  

---

## 10. Useful npm scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local website |
| `npm run build` | Production build → `dist/` |
| `npm run lint` | Check the code for common mistakes (ESLint) |
| `npm test` | Run the automated tests (Vitest) |
| `npm run check` | Lint, test and build in one go; run before every deploy |
| `npm run preview` | Preview production build |
| `npm run studio` | Local Sanity Studio |
| `npm run studio:deploy` | Deploy Studio to Sanity hosting |

---

## 11. Troubleshooting

**Blank page on `/menu` after deploy**  
SPA rewrite missing — confirm `_redirects` is in `dist` (Netlify) or `vercel.json` is present (Vercel).

**Site ignores Studio edits**  
- Env vars set and site **redeployed**?  
- CORS includes your live domain?  
- Content **published** in Studio (not only draft)?  

**Studio won’t start**  
Check `studio/.env` has a real `SANITY_STUDIO_PROJECT_ID`, not `yourProjectId`.

**Form “does nothing”**  
Expected on some desktops without a default mail app. Use phone/email links as backup, or add a form backend later.
