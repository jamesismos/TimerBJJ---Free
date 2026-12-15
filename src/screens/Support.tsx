import { useMemo, useState } from 'react'
import qrcode from 'qrcode-generator'
import { Page } from '../components/ui'
import { tr } from '../lib/i18n'
import { BTC, pixPayload } from '../lib/pix'

function Copiar({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [ok, setOk] = useState<boolean | null>(null)
  return (
    <>
      <button
        className="btn primary"
        onClick={() => {
          const p = navigator.clipboard?.writeText(texto)
          if (!p) return setOk(false)
          p.then(() => setOk(true)).catch(() => setOk(false))
        }}
      >
        {rotulo}
      </button>
      <span className="muted" role="status">
        {ok === null ? '' : ok ? tr('Copiado!') : tr('Não deu para copiar. Selecione o texto abaixo.')}
      </span>
    </>
  )
}

export default function Support() {
  const pix = useMemo(() => pixPayload(), [])
  const svg = useMemo(() => {
    const q = qrcode(0, 'M')
    q.addData(pix)
    q.make()
    return q.createSvgTag({ cellSize: 5, margin: 12, scalable: true })
  }, [pix])
  return (
    <Page title={tr('Apoiar o projeto')}>
      <p>{tr('O TimerBJJ é gratuito e nada é bloqueado. Se ele ajuda o seu treino, uma doação de qualquer valor ajuda a manter e melhorar o projeto.')}</p>
      <section className="metodo">
        <h2>Pix ({tr('Brasil')})</h2>
        <div className="qr" role="img" aria-label="QR Code Pix" dangerouslySetInnerHTML={{ __html: svg }} />
        <div className="actions">
          <Copiar texto={pix} rotulo={tr('Copiar código Pix')} />
        </div>
        <p className="muted codigo">{pix}</p>
        <p className="muted">{tr('Confira no app do banco se o recebedor é James Oliveira.')}</p>
      </section>
      <section className="metodo">
        <h2>Bitcoin</h2>
        <div className="actions">
          <Copiar texto={BTC} rotulo={tr('Copiar endereço Bitcoin')} />
        </div>
        <p className="muted codigo">{BTC}</p>
      </section>
    </Page>
  )
}
