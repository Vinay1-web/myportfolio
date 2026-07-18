# Chukka Vinay Kumar — Portfolio

A Next.js (React + Node.js) portfolio site, rebuilt from the reference layout at
https://teebs339.github.io/portfolio/ with the exact same design, animations,
and page structure — only the content has been replaced with Vinay's own
experience, projects, education, achievements, certifications, and skills.

## Tech stack
- Next.js 15 (App Router) + React 19 — runs on Node.js
- TypeScript
- Tailwind CSS + shadcn/ui components
- Static export (`next export`) so it can be hosted for free on GitHub Pages,
  or run as a normal Node.js server anywhere else (Vercel, Render, your own VPS, etc.)

## 1. Install & run locally
You need Node.js 18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you should see the site with your photo, resume,
projects, experience, education, achievements, and certifications already filled in.

## 2. Where everything lives
- `lib/data.ts` — **all your content** (name, bio, experience, education,
  projects, achievements, certifications, skills, contact info). Edit this
  one file to update anything on the site — the whole site is data-driven,
  so you never need to touch the page/component code.
- `public/pfp.jpeg` — your profile photo (already added from your upload).
- `public/resume.pdf` — your resume (already added).
- `public/projects/` — banner images for each project card. These are
  placeholder graphics I generated since no real screenshots existed for
  the AI projects — swap them out with real screenshots whenever you have them.
- `public/certificates/` — a few of your actual certificate images, linked
  from the achievements/certifications sections ("View Certificate" buttons).

## 3. Before you deploy — 2 things to finish

### a) Contact form (Web3Forms)
The contact form uses [Web3Forms](https://web3forms.com/) to send messages
straight to your inbox. The access key is **not** hardcoded in
`components/contact-form.tsx` — it's read from an environment variable:

```ts
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!;
```

**Local development:**
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Get a free access key at https://web3forms.com/ (just enter your email,
   no signup/password needed), then put it in `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
   ```
3. `.env.local` is already in `.gitignore`, so it will never be committed.

**Deploying to Vercel:**
1. In your Vercel project, go to **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` with your Web3Forms key as the value.
3. Redeploy — Vercel injects it at build time, so you never need to put the
   key in your source code or commit it to GitHub.

> Note: because Web3Forms is called directly from the browser, this key is
> still visible in the network request/browser devtools once the site is
> live — that's normal for this kind of client-side form service. The point
> of `.env.local`/Vercel env vars isn't to make the key secret, it's to keep
> it out of your GitHub repo and make it easy to change without touching code.
> If someone did copy it, the worst case is spam submissions landing in your
> inbox — they'd have no access to your email account itself.

### b) GitHub Pages base path
`next.config.mjs` and `app/layout.tsx` set `basePath: '/portfolio'` in
production, which is only correct if your GitHub repo is named exactly
`portfolio` (so the site lives at `https://vinay1-web.github.io/portfolio`).
If you name the repo something else, update both files to match
(`/your-repo-name`), or remove `basePath`/`assetPrefix` entirely if you're
deploying somewhere other than GitHub Pages (e.g. Vercel).

## 4. Deploy to GitHub Pages (free)
1. Create a new GitHub repo named `portfolio` under your account
   (`github.com/Vinay1-web/portfolio`).
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Vinay1-web/portfolio.git
   git push -u origin main
   ```
3. In the repo settings → Pages, set the source to **GitHub Actions**
   (a workflow is already included at `.github/workflows/`, so it will
   build and deploy automatically on every push to `main`).
4. Your site will be live at `https://vinay1-web.github.io/portfolio`.

## 5. Updating content later
Just edit `lib/data.ts` — add new projects, achievements, or certifications
as you complete them, following the same object shape already used there.
