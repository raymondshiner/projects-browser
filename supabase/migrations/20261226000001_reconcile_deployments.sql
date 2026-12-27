-- Reconcile the registry against what is actually deployed (audit 2026-12-26).
-- The registry had drifted badly: it knew 11 of 21 live hostnames, advertised a
-- dead URL, listed two live sites as unshipped, and missed the entire tier of
-- Worker-hosted apps on shiner.app.

-- ── Corrections to existing rows ──────────────────────────────────────────────

-- browse.shiner.app now 301s to the apex; the apex is the canonical front door.
update public.projects
set live_url = 'https://shiner.app',
    title    = 'shiner.app'
where slug = 'projects-browser';

-- raymondshiner.com redirects to www; record where it actually lands.
update public.projects set live_url = 'https://www.raymondshiner.com'
where slug = 'raymondshiner-com';

-- shinersolutions.com returns 403. The domain lives in the business Cloudflare
-- account while the Pages project sits in the personal one, so it was never
-- attached. Not shipped until that is fixed — stop advertising a dead URL.
update public.projects
set live_url = null,
    status   = 'in-progress'
where slug = 'shinersolutions-com';

-- Spruce shipped 2026-12-26 (Cloudflare Pages; custom domain still pending).
update public.projects
set live_url = 'https://spruce-b17.pages.dev',
    status   = 'shipped'
where slug = 'spruce';

-- Almanac has been live on sirlexicon.com for months, plus five vanity
-- redirects (books/games/movies/music/shows) via the sirlexicon-redirects worker.
update public.projects
set live_url = 'https://almanac.sirlexicon.com',
    status   = 'shipped'
where slug = 'almanac';

-- Schoolhouse: GitHub repo archived, stray Vercel deployment deleted 2026-12-26.
update public.projects set status = 'archived' where slug = 'schoolhouse';

-- Shiner Software: the business was dropped 2026-09-30. Never deployed.
update public.projects set status = 'archived' where slug = 'shiner-software';

-- albhed.raymondshiner.com no longer resolves (NXDOMAIN) but was still linked
-- from the live details page.
update public.projects
set details_md = replace(details_md,
  '- [albhed.raymondshiner.com](https://albhed.raymondshiner.com) — live',
  '- [albhed.shiner.app](https://albhed.shiner.app) — live')
where slug = 'al-bhed-translator';

-- CMFC moved to Cloudflare Pages; the duplicate Vercel deployment was deleted.
update public.projects
set details_md = replace(details_md,
  'Astro + Tailwind v4 on Vercel.',
  'Astro + Tailwind v4 on Cloudflare Pages.')
where slug = 'cmfc-spokane';

-- ── Rows that never existed: the shiner.app Worker tier ───────────────────────

insert into public.projects
  (slug, title, blurb, tags, stack, live_url, repo_url, category, status, sort, kind) values

('atlas', 'Atlas',
 'Media tracker across five catalogs — film, TV, games, books and music — with accounts, friends, private notes and shareable public profiles.',
 '{media,tracker,pwa}', '{React 19,TypeScript,Vite,Cloudflare Workers,Cloudflare D1}',
 'https://atlas.shiner.app', 'https://github.com/raymondshiner/atlas',
 'personal', 'shipped', 130, 'site'),

('eldarin', 'Eldarin',
 'Learn Elvish — a Quenya course and reference that works offline, with a printable companion workbook.',
 '{language,tolkien,education}', '{JavaScript,Cloudflare Workers,Service Worker}',
 'https://elvish.shiner.app', null,
 'personal', 'shipped', 140, 'site'),

('ink-and-form', 'Ink & Form',
 'Dip-pen calligraphy reference — letterform construction, stroke order and drills for the pointed and broad-edge pen.',
 '{calligraphy,reference}', '{JavaScript,Cloudflare Workers}',
 'https://inkform.shiner.app', null,
 'personal', 'shipped', 150, 'site'),

('inkwell', 'Inkwell',
 'Dependency-free calligraphy practice app: renders dip-pen letterforms stroke by stroke on canvas, tracks progress locally, and exports a printable practice-card PDF.',
 '{calligraphy,canvas,print}', '{JavaScript,Canvas}',
 'https://inkwell-a8l.pages.dev', 'https://github.com/raymondshiner/inkwell',
 'personal', 'shipped', 160, 'site'),

('shiner-launcher', 'App Launcher',
 'The front door to everything running on shiner.app — one grid, every app.',
 '{meta,launcher}', '{JavaScript,Cloudflare Workers}',
 'https://dashboard.shiner.app', null,
 'personal', 'shipped', 170, 'site'),

('shiner-home', 'Shiner Sign-in',
 'Shared sign-in service backing the apps on shiner.app.',
 '{auth,infra}', '{JavaScript,Cloudflare Workers,Cloudflare D1}',
 'https://home.shiner.app', null,
 'personal', 'shipped', 180, 'site'),

('shiner-shenanigans', 'Shiner Shenanigans',
 'Family corner of the internet, on its own domain.',
 '{family,web}', '{Next.js,React,Vercel}',
 'https://www.shiners.space', null,
 'personal', 'shipped', 190, 'site');
