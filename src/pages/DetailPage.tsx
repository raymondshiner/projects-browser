import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowUpRight, ArrowLeft, Check, CodeXml, CalendarDays } from 'lucide-react'
import type { Project } from '@/types'
import { Header, Footer, Technologies, dateLabel } from '@/components/Frame'
import { Cover } from '@/components/Cover'

export function DetailPage({ project: p, built_at }: { project: Project; built_at: string }) {
  return (
    <>
      <Header />
      <main className="wrap detail">
        <a
          className="back"
          href="/"
          onClick={(e) => {
            if (
              document.referrer &&
              new URL(document.referrer).origin === location.origin &&
              new URL(document.referrer).pathname === '/' &&
              history.length > 1 &&
              !e.metaKey &&
              !e.ctrlKey
            ) {
              e.preventDefault()
              history.back()
            }
          }}
        >
          <ArrowLeft /> All projects
        </a>
        <div className="hero-detail">
          <div>
            <div className="muted dateline">
              <CalendarDays /> Updated {dateLabel(p.date)} · {p.type}
            </div>
            <h1>{p.title}</h1>
            <p>{p.blurb}</p>
            <Technologies items={p.stack} full />
            <div className="actions">
              {p.live_url && (
                <a className="button" href={p.live_url} target="_blank" rel="noreferrer">
                  Visit {new URL(p.live_url).hostname} <ArrowUpRight />
                </a>
              )}
              {p.repo_url && (
                <a className="button light" href={p.repo_url} target="_blank" rel="noreferrer">
                  <CodeXml /> Source code
                </a>
              )}
            </div>
          </div>
          <div className="cover">
            <Cover slug={p.slug} />
          </div>
        </div>
        <div className="article-body">
          {p.features.length > 0 && (
            <section>
              <h2>Features</h2>
              <ul className="features">
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {p.screenshot_url && (
            <img
              className="screenshot"
              src={p.screenshot_url}
              loading="lazy"
              alt={p.title + ' interface'}
              onError={(e) => {
                e.currentTarget.hidden = true
              }}
            />
          )}
          {p.details_md && (
            <section className="prose">
              {!p.details_md.trim().startsWith('#') && <h2>Project notes</h2>}
              <Markdown remarkPlugins={[remarkGfm]}>{p.details_md}</Markdown>
            </section>
          )}
        </div>
      </main>
      <Footer built={built_at} />
    </>
  )
}
