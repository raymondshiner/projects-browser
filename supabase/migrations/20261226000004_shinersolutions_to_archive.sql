-- shinersolutions.com belongs in the Archive group, not among the main deployed
-- sites (decision 2026-12-26). Same treatment as the retired portfolio versions:
-- archived status, but still reachable at the host that serves it. No further
-- work is planned on the domain or the brand.
update public.projects
set live_url = 'https://shinersolutions.pages.dev',
    status   = 'archived'
where slug = 'shinersolutions-com';
