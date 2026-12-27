-- shinersolutions.com is being moved off the business Cloudflare account and
-- kept dark (decision 2026-12-26). The brand is not being revived; the domain
-- is retained only so the name stays available for a future venture.
update public.projects
set live_url = null,
    status   = 'archived'
where slug = 'shinersolutions-com';
