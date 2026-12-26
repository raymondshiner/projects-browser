import catalog from '../catalog/public.json' with { type: 'json' }

// Only explicitly public deployments may add a project. Supabase-only notes
// disappear from the site when the corresponding row leaves the public set.
export function assemble(rows, items = catalog) {
  const bySlug = new Map(rows.map((row) => [row.slug, row]))
  const hosts = new Set()
  const entries = []
  for (const [slug, item] of Object.entries(items)) {
    const row = bySlug.get(slug)
    if (item.hidden || (!row && !item.details)) continue
    if (
      !/^[a-z0-9-]+$/.test(slug) ||
      !['Apps', 'Websites', 'Tools', 'Archive'].includes(item.type) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
      !Number.isFinite(Date.parse(item.date))
    )
      throw Error('Invalid entry ' + slug)
    const live_url = item.url ? 'https://' + item.url : (row?.live_url ?? null)
    if (live_url) {
      const url = new URL(live_url)
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        url.port ||
        url.search ||
        url.hash ||
        /^(home|signin|browse|admin|private|preview|test|staging|dev)\./i.test(url.hostname) ||
        (url.hostname === 'dashboard.shiner.app' && slug !== 'shiner-apps') ||
        hosts.has(url.hostname)
      )
        throw Error('Invalid or duplicate public URL for ' + slug)
      hosts.add(url.hostname)
    }
    if (!item.summary || !(item.title || row?.title) || !(item.stack || row?.stack)?.length)
      throw Error('Incomplete ' + slug)
    const old = row || {}
    entries.push({
      slug,
      title: item.title || old.title,
      type: item.type,
      date: item.date,
      blurb: item.summary,
      stack: item.stack || old.stack,
      live_url,
      repo_url: old.repo_url || null,
      screenshot_url: slug === 'projects-browser' ? null : old.screenshot_url || null,
      details_md: (item.details || old.details_md || '').replaceAll(
        'albhed.raymondshiner.com',
        'albhed.shiner.app',
      ),
      features: item.features || old.features || [],
      tags: old.tags || [],
    })
  }
  return entries
}
