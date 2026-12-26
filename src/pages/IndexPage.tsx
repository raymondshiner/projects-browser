import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowDownWideNarrow,
  CalendarDays,
  ChevronDown,
  CodeXml,
  LayoutGrid,
  List,
  ListFilter,
  Search,
  X,
  ChartNoAxesGantt,
} from 'lucide-react'
import type { Project } from '@/types'
import { Header, Footer, Technologies, dateLabel } from '@/components/Frame'
import { Cover } from '@/components/Cover'

const groups = ['All projects', 'Apps', 'Websites', 'Tools', 'Archive']
const modes = [
  ['Grid', LayoutGrid],
  ['List', List],
  ['Timeline', ChartNoAxesGantt],
] as const
const orders = ['Featured', 'Last updated', 'Name A–Z']
const empty = { q: '', type: groups[0], view: 'Grid', tech: '', sort: orders[0] }
const normalize = (s: string) => s.replace(/ (?:v)?\d+(?:\.\d+)*$/, '')
const text = (p: Project) =>
  [p.title, p.blurb, p.live_url, p.type, ...p.tags, ...p.stack].join(' ').toLowerCase()

function ProjectCard({ p }: { p: Project }) {
  const detail = '/p/' + p.slug + '/'
  return (
    <article className="project">
      <a className="cover" href={detail} aria-hidden="true" tabIndex={-1}>
        <Cover slug={p.slug} />
      </a>
      <div className="info">
        <div className="card-heading">
          <h2>
            <a href={detail}>{p.title}</a>
          </h2>
          {p.live_url && (
            <a
              className="launch"
              aria-label={'Launch ' + p.title}
              title={'Visit ' + new URL(p.live_url).hostname}
              href={p.live_url}
              rel="noreferrer"
              target="_blank"
            >
              <ArrowUpRight />
            </a>
          )}
        </div>
        <p>{p.blurb}</p>
        <Technologies items={p.stack} />
      </div>
      <div className="meta">
        <time dateTime={p.date}>
          <CalendarDays /> Updated {dateLabel(p.date)}
        </time>
        {p.repo_url && (
          <a
            className="source"
            href={p.repo_url}
            rel="noreferrer"
            target="_blank"
            title="View source"
            aria-label={'Source code for ' + p.title}
          >
            <CodeXml />
          </a>
        )}
        <a href={detail} className="more" aria-label={'Details for ' + p.title}>
          Details <span>→</span>
        </a>
      </div>
    </article>
  )
}

export function IndexPage({ projects, built_at }: { projects: Project[]; built_at: string }) {
  const [s, set] = useState(empty)
  const input = useRef<HTMLInputElement>(null)
  const techs = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((p) => p.stack.map(normalize)))).sort((a, b) =>
        a.localeCompare(b, 'en'),
      ),
    [projects],
  )
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(location.search)
      const next = { ...empty }
      for (const k of Object.keys(empty) as (keyof typeof empty)[]) {
        const value = params.get(k)
        if (
          value &&
          (k === 'q' ||
            (k === 'type'
              ? groups
              : k === 'sort'
                ? orders
                : k === 'tech'
                  ? techs
                  : modes.map((m) => String(m[0]))
            ).includes(value))
        )
          next[k] = value.slice(0, 120)
      }
      set(next)
    }
    read()
    function key(e: KeyboardEvent) {
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)
      ) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', key)
    window.addEventListener('popstate', read)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('popstate', read)
    }
  }, [techs])
  function update(changes: Partial<typeof empty>) {
    const next = { ...s, ...changes }
    set(next)
    const params = new URLSearchParams()
    for (const k of Object.keys(empty) as (keyof typeof empty)[])
      if (next[k] !== empty[k]) params.set(k, next[k])
    history.replaceState(null, '', params.size ? '/?' + params : '/')
  }
  const words = s.q.toLowerCase().trim().split(/\s+/)
  const matched = projects.filter(
    (p) =>
      (!s.tech || p.stack.map(normalize).includes(s.tech)) && words.every((w) => text(p).includes(w)),
  )
  const shown = matched.filter((p) => s.type === groups[0] || p.type === s.type)
  if (s.view === 'Timeline' || s.sort === orders[1]) shown.sort((a, b) => b.date.localeCompare(a.date))
  else if (s.sort === orders[2]) shown.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  const months = Array.from(new Set(shown.map((p) => p.date.slice(0, 7))))
  return (
    <>
      <Header />
      <main className="wrap explorer">
        <div className="pagehead">
          <div>
            <h1>
              Project portfolio<span>.</span>
            </h1>
            <p>Web apps, websites, and developer tools I’ve built.</p>
          </div>
          <div className="controls">
            <div className="search">
              <Search />
              <input
                aria-label="Search projects"
                ref={input}
                value={s.q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search projects..."
                maxLength={120}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    update({ q: '' })
                    input.current?.blur()
                  }
                }}
              />
              {s.q ? (
                <button
                  aria-label="Clear search"
                  onClick={() => {
                    update({ q: '' })
                    input.current?.focus()
                  }}
                >
                  <X />
                </button>
              ) : (
                <kbd>/</kbd>
              )}
            </div>
            <div role="group" aria-label="Display mode" className="seg">
              {modes.map(([label, Icon]) => (
                <button
                  key={label}
                  title={label + ' view'}
                  aria-label={label + ' view'}
                  aria-pressed={s.view === label}
                  onClick={() => update({ view: label })}
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="toolbar">
          <div className="tabs" role="group" aria-label="Project type">
            {groups.map((g) => (
              <button key={g} aria-pressed={g === s.type} onClick={() => update({ type: g })}>
                {g} {s.type === g && <b>{shown.length}</b>}
              </button>
            ))}
          </div>
          <div className="filters">
            <label className={s.tech ? 'filtered' : ''}>
              <ListFilter />
              <span>{s.tech || 'Tech stack'}</span>
              <ChevronDown />
              <select
                aria-label="Tech stack"
                value={s.tech}
                onChange={(e) => update({ tech: e.target.value })}
              >
                <option value="">All technologies</option>
                {techs.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            {s.view !== 'Timeline' && (
              <label>
                <ArrowDownWideNarrow />
                <span>{s.sort}</span>
                <ChevronDown />
                <select
                  aria-label="Sort by"
                  value={s.sort}
                  onChange={(e) => update({ sort: e.target.value })}
                >
                  {orders.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            )}
            {(s.tech || s.q) && (
              <button onClick={() => update({ q: '', tech: '' })} className="clear">
                Clear
              </button>
            )}
          </div>
        </div>
        <span className="sr" role="status">
          {shown.length} projects
        </span>
        {!shown.length ? (
          <div className="empty">
            <Search />
            <h2>No matching projects</h2>
            <p>Try a different name or technology.</p>
            <button className="button" onClick={() => update({ ...empty, view: s.view })}>
              Reset filters
            </button>
          </div>
        ) : s.view === 'Timeline' ? (
          <div className="timeline">
            {months.map((m) => (
              <section key={m}>
                <h3>{dateLabel(m + '-01', true)}</h3>
                <div className="list">
                  {shown
                    .filter((p) => p.date.startsWith(m))
                    .map((p) => (
                      <ProjectCard key={p.slug} p={p} />
                    ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={s.view.toLowerCase()}>
            {shown.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        )}
      </main>
      <Footer built={built_at} />
    </>
  )
}
