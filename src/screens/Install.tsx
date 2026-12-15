import { useMemo, useState } from 'react'
import { Chips, Page } from '../components/ui'
import { currentDevice, guideFor, type GuideId } from '../lib/device'
import { GUIAS, ORDEM_GUIAS } from '../lib/guides'
import { tr } from '../lib/i18n'
import { useInstall } from '../lib/install'

export default function Install() {
  const meu = useMemo(() => guideFor(currentDevice().platform), [])
  const [guia, setGuia] = useState<GuideId>(meu)
  const { canPrompt, installed, prompt } = useInstall()
  const g = GUIAS[guia]

  return (
    <Page title={tr('Instalar')}>
      <div className="install">
        {installed && <p>{tr('Você já está usando o app instalado.')}</p>}
        {canPrompt && !installed && (
          <div className="actions">
            <button className="btn primary big" onClick={() => void prompt()}>
              {tr('Instalar neste aparelho')}
            </button>
          </div>
        )}
        <h2>{tr('Escolha o seu aparelho')}</h2>
        <Chips<GuideId> value={guia} onChange={setGuia} options={ORDEM_GUIAS.map((id) => ({ value: id, label: tr(GUIAS[id].nome) }))} />
        <section className="metodo">
          <h2>{tr(g.nome)}</h2>
          <ol>
            {g.passos.map((p) => (
              <li key={p}>{tr(p).replace('{host}', window.location.host)}</li>
            ))}
          </ol>
          {g.nota && <p className="muted">{tr(g.nota)}</p>}
        </section>
      </div>
    </Page>
  )
}
