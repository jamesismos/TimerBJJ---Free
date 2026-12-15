import { tr } from '../lib/i18n'
import { useState } from 'react'
import { Chips, Page, Stepper } from '../components/ui'
import { playPhaseStart, unlockAudio } from '../lib/audio'
import { DEFAULT_PHRASES } from '../lib/engine'
import { resetAll, useSettings, type SoundStyle } from '../lib/storage'

const COLORS = ['#11804a', '#1d63c4', '#6b3fa0', '#7a4a22', '#b3131f', '#3f474d']

export default function Settings() {
  const [s, set] = useSettings()
  const [confirm, setConfirm] = useState(false)

  const onLogo = (file?: File) => {
    if (!file) return
    if (file.size > 1_500_000) {
      alert(tr('Imagem muito grande. Use até 1,5 MB.'))
      return
    }
    const r = new FileReader()
    r.onload = () => set({ logoData: String(r.result) })
    r.readAsDataURL(file)
  }

  return (
    <Page title={tr('Personalizar')}>
      <label className="field">
        <span>{tr('Nome da academia')}</span>
        <input value={s.academy} onChange={(e) => set({ academy: e.target.value })} maxLength={30} />
      </label>
      <label className="field">
        <span>{tr('Equipe')}</span>
        <input value={s.team} onChange={(e) => set({ team: e.target.value })} maxLength={30} />
      </label>
      <label className="field">
        <span>{tr('Professor (opcional)')}</span>
        <input value={s.teacher} onChange={(e) => set({ teacher: e.target.value })} maxLength={40} />
      </label>
      <div className="field">
        <span>{tr('Cor de destaque')}</span>
        <div className="chips">
          {COLORS.map((c) => (
            <button key={c} className={`swatch ${s.accent === c ? 'on' : ''}`} style={{ background: c }} onClick={() => set({ accent: c })} aria-label={`${tr('Cor de destaque')} ${c}`} />
          ))}
        </div>
      </div>

      <div className="field">
        <span>{tr('Logo (opcional)')}</span>
        <div className="chips">
          <label className="btn file">
            {tr('Escolher imagem')}
            <input type="file" accept="image/*" onChange={(e) => onLogo(e.target.files?.[0])} hidden />
          </label>
          {s.logoData && (
            <button className="btn danger" onClick={() => set({ logoData: '' })}>
              {tr('Remover logo')}
            </button>
          )}
        </div>
      </div>

      <label className="field">
        <span>{tr('Imagem de fundo (endereço da imagem, opcional)')}</span>
        <input type="url" value={s.bgUrl} onChange={(e) => set({ bgUrl: e.target.value })} placeholder="https://..." />
      </label>

      <div className="field">
        <span>{tr('Som')}</span>
        <Chips<SoundStyle>
          value={s.sound}
          onChange={(v) => set({ sound: v })}
          options={[
            { value: 'arena', label: tr('Timer de parede') },
            { value: 'sino', label: tr('Sino clássico') },
            { value: 'beep', label: tr('Beep') },
            { value: 'buzina', label: tr('Buzina') },
            { value: 'mudo', label: tr('Mudo') },
          ]}
        />
        <button
          className="btn"
          onClick={() => {
            unlockAudio()
            playPhaseStart('work')
          }}
        >
          {tr('Testar som')}
        </button>
      </div>
      <Stepper label={tr('Volume')} value={s.volume} onChange={(n) => set({ volume: n })} min={0} max={100} steps={[5, 20]} />

      <div className="field">
        <span>{tr('Frases motivacionais')}</span>
        <Chips<'sim' | 'nao'> value={s.showPhrases ? 'sim' : 'nao'} onChange={(v) => set({ showPhrases: v === 'sim' })} options={[{ value: 'sim', label: tr('Mostrar') }, { value: 'nao', label: tr('Ocultar') }]} />
        <textarea rows={5} value={s.phrases.map((p) => tr(p)).join('\n')} onChange={(e) => set({ phrases: e.target.value.split('\n') })} aria-label={tr('Frases, uma por linha')} />
        <button className="btn" onClick={() => set({ phrases: DEFAULT_PHRASES })}>
          {tr('Restaurar frases padrão')}
        </button>
      </div>

      <div className="actions">
        {!confirm ? (
          <button className="btn danger" onClick={() => setConfirm(true)}>
            {tr('Restaurar tudo')}
          </button>
        ) : (
          <>
            <button
              className="btn danger"
              onClick={() => {
                resetAll()
                setConfirm(false)
              }}
            >
              {tr('Confirmar: apagar timers, playlists e ajustes')}
            </button>
            <button className="btn" onClick={() => setConfirm(false)}>
              {tr('Cancelar')}
            </button>
          </>
        )}
      </div>
      <p className="muted">TimerBJJ 1.0</p>
    </Page>
  )
}
