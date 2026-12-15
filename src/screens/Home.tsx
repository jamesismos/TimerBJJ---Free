import { useEffect, useRef } from 'react'
import { Icon } from '../components/icons'
import { Brand } from '../components/ui'
import { TEMPLATES, TYPE_LABEL, buildPhases, formatTime, totalSeconds } from '../lib/engine'
import { useInstall } from '../lib/install'
import { LANGS, lang, setLang, tr, type Lang } from '../lib/i18n'
import { go } from '../lib/nav'
import { useSettings, useTimers } from '../lib/storage'

const MENU = [
  { to: '/timers', icon: 'timer', title: 'Timers' },
  { to: '/scoreboard', icon: 'placar', title: 'Placar' },
  { to: '/playlists', icon: 'lista', title: 'Playlists' },
  { to: '/settings', icon: 'ajustes', title: 'Personalizar' },
  { to: '/support', icon: 'apoio', title: 'Apoiar o projeto' },
] as const

export default function Home() {
  const [s] = useSettings()
  const { list } = useTimers()
  const hero = useRef<HTMLButtonElement>(null)
  useEffect(() => hero.current?.focus(), [])

  const { canPrompt, installed, prompt } = useInstall()
  const onInstall = () => (canPrompt ? void prompt() : go('/install'))

  const last = [...list, ...TEMPLATES].find((t) => t.id === s.lastTimerId) ?? TEMPLATES[0]
  const total = totalSeconds(buildPhases(last))

  return (
    <main className="shell">
      <aside className="rail">
        <Brand />
        <nav className="rail-nav" aria-label="Menu">
          {MENU.map((m) => (
            <button key={m.to} className="rail-item" onClick={() => go(m.to)}>
              <Icon name={m.icon} />
              {tr(m.title)}
            </button>
          ))}
          {!installed && (
            <button className="rail-item" onClick={onInstall}>
              <Icon name="instalar" />
              {tr('Instalar')}
            </button>
          )}
        </nav>
        <footer className="rail-foot">
          <label className="idioma">
            <Icon name="idioma" />
            <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Idioma / Language">
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nome}
                </option>
              ))}
            </select>
          </label>
        </footer>
      </aside>

      <section className="hero">
        <span className="hero-kicker">{tr('Pronto para treinar')}</span>
        <h1 className="hero-title">{tr(last.name)}</h1>
        <p className="muted">
          {tr(TYPE_LABEL[last.type])}
          {last.type === 'countup' ? '' : ` · ${formatTime(total)}`}
        </p>
        <div className="actions">
          <button ref={hero} className="btn primary big" onClick={() => go('/tv')}>
            ▶ {tr('Abrir em tela de TV')}
          </button>
          <button className="btn big" onClick={() => go('/timers')}>
            {tr('Escolher outro')}
          </button>
        </div>
      </section>

      <a className="credit" href="https://www.instagram.com/jamesoliveiramg/" target="_blank" rel="noreferrer" tabIndex={-1} aria-label="Criado por @jamesoliveiramg no Instagram">
        <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
        by @jamesoliveiramg
      </a>
    </main>
  )
}
