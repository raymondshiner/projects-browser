import { ArrowUpRight, CodeXml, Mail, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="mast">
      <div className="wrap mast-in">
        <a className="identity" href="/">
          <img width="37" height="37" alt="" src="/favicon.svg" />
          <span>
            Raymond Shiner<small>Software Engineer</small>
          </span>
        </a>
        <button
          className="square mobile-menu"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={'nav' + (open ? ' expanded' : '')} aria-label="Profile">
          <a href="https://www.raymondshiner.com" target="_blank" rel="noreferrer">
            About me <ArrowUpRight />
          </a>
          <a href="https://github.com/raymondshiner" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <a href="https://www.linkedin.com/in/raymondshiner" target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight />
          </a>
          <a className="button" href="mailto:raymondshiner@gmail.com">
            <Mail /> Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer({ built }: { built: string }) {
  return (
    <footer className="wrap foot">
      <span>© {built.slice(0, 4)} Raymond Shiner</span>
      <a href="https://dashboard.shiner.app">
        App launcher <ArrowUpRight />
      </a>
      <a href="https://github.com/raymondshiner/projects-browser">
        <CodeXml /> Portfolio source
      </a>
    </footer>
  )
}

export function dateLabel(date: string, monthOnly = false) {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: monthOnly ? 'long' : 'short',
    day: monthOnly ? undefined : 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function Technologies({ items, full = false }: { items: string[]; full?: boolean }) {
  const count = full ? items.length : 3
  return (
    <ul className="tech" aria-label="Technologies">
      {items.slice(0, count).map((name) => (
        <li key={name}>{name}</li>
      ))}
      {items.length > count && (
        <li title={items.slice(count).join(', ')} aria-label={items.slice(count).join(', ')}>
          +{items.length - count}
        </li>
      )}
    </ul>
  )
}
