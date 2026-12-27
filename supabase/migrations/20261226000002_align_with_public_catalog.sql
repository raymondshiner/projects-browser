-- Align the reconcile with catalog/public.json, which landed concurrently and is
-- now the gate for what the site renders. The catalog had already chosen slugs
-- for three of the apps added in 20261226000001, so drop the duplicates.
delete from public.projects where slug in ('eldarin', 'ink-and-form', 'shiner-launcher');

-- shiner-home is the shared sign-in service and shiner-shenanigans is a family
-- site; neither belongs in a public portfolio, and neither is in the catalog.
delete from public.projects where slug in ('shiner-home', 'shiner-shenanigans');

-- shinersolutions.pages.dev does serve; only the .com custom domain is broken
-- (it lives in the business Cloudflare account and was never attached). The
-- catalog already points at the working host, so match it.
update public.projects
set live_url = 'https://shinersolutions.pages.dev',
    status   = 'shipped'
where slug = 'shinersolutions-com';
