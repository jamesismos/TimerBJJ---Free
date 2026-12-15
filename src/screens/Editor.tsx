import { tr } from '../lib/i18n'
import { useState } from 'react'
import { Chips, Page, Stepper } from '../components/ui'
import { TEMPLATES, TYPE_LABEL, blankTimer, buildPhases, formatTime, newId, totalSeconds, type TimerConfig, type TimerType } from '../lib/engine'
import { go, goBack } from '../lib/nav'
import { useTimers } from '../lib/storage'

export default function Editor({ id }: { id: string }) {
  const { list, save, remove } = useTimers()
  const existing = list.find((t) => t.id === id)
  const template = TEMPLATES.find((t) => t.id === id)
  const [t, setT] = useState<TimerConfig>(() => {
    if (existing) return existing
    if (template) return { ...template, id: newId(), name: tr(template.name) }
    return blankTimer()
  })
  const patch = (p: Partial<TimerConfig>) => setT((cur) => ({ ...cur, ...p }))
  const total = totalSeconds(buildPhases(t))
  const type = t.type
  const usesRest = type === 'rounds' || type === 'tabata' || type === 'circuit' || type === 'openmat'
  const usesRounds = usesRest

  const commit = (run: boolean) => {
    const clean = { ...t, name: t.name.trim() || tr('Timer sem nome') }
    save(clean)
    if (run) go(`/run/${clean.id}`)
    else goBack()
  }

  return (
    <Page title={existing ? tr('Editar timer') : tr('Novo timer')}>
      <label className="field">
        <span>{tr('Nome')}</span>
        <input value={t.name} onChange={(e) => patch({ name: e.target.value })} maxLength={40} />
      </label>

      <div className="field">
        <span>{tr('Tipo')}</span>
        <Chips<TimerType>
          value={type}
          onChange={(v) => patch({ type: v })}
          options={(Object.keys(TYPE_LABEL) as TimerType[]).map((k) => ({ value: k, label: tr(TYPE_LABEL[k]) }))}
        />
      </div>

      {type !== 'countup' && <Stepper label={tr('Preparação')} value={t.prep} onChange={(n) => patch({ prep: n })} steps={[5, 30]} max={600} time />}
      {type !== 'countup' && (
        <Stepper
          label={type === 'countdown' ? tr('Tempo') : type === 'circuit' ? tr('Tempo por estação') : tr('Tempo de round')}
          value={t.work}
          onChange={(n) => patch({ work: n })}
          steps={[5, 60]}
          min={5}
          max={36000}
          time
        />
      )}
      {usesRest && <Stepper label={tr('Descanso')} value={t.rest} onChange={(n) => patch({ rest: n })} steps={[5, 30]} max={1800} time />}
      {usesRounds && <Stepper label={type === 'circuit' ? tr('Voltas') : 'Rounds'} value={t.rounds} onChange={(n) => patch({ rounds: n })} min={1} max={99} steps={[1, 5]} />}
      {type === 'circuit' && <Stepper label={tr('Estações')} value={t.stations} onChange={(n) => patch({ stations: n })} min={1} max={30} steps={[1, 5]} />}

      <p className="muted">{type === 'countup' ? tr('Cronômetro sem limite de tempo.') : `${tr('Duração total')}: ${formatTime(total)}`}</p>

      <div className="actions">
        <button className="btn primary" onClick={() => commit(true)}>
          {tr('Salvar e iniciar')}
        </button>
        <button className="btn" onClick={() => commit(false)}>
          {tr('Salvar')}
        </button>
        {existing && (
          <button
            className="btn danger"
            onClick={() => {
              remove(existing.id)
              goBack()
            }}
          >
            {tr('Excluir')}
          </button>
        )}
      </div>
    </Page>
  )
}
