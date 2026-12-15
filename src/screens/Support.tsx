import { useMemo, useState } from 'react'
import qrcode from 'qrcode-generator'
import { Page } from '../components/ui'
import { tr } from '../lib/i18n'
import { BTC, pixPayload } from '../lib/pix'

function Doacao({ titulo, codigo, qr, rotulo, nota }: { titulo: string; codigo: string; qr: string; rotulo: string; nota: string }) {
  const [ok, setOk] = useState<boolean | null>(null)
  const svg = useMemo(() => {
    const q = qrcode(0, 'M')
    q.addData(qr)
    q.make()
    return q.createSvgTag({ cellSize: 5, margin: 20, scalable: true })
  }, [qr])
  const copiar = () => {
    const p = navigator.clipboard?.writeText(codigo)
    if (!p) return setOk(false)
    p.then(() => setOk(true)).catch(() => setOk(false))
  }
  return (
    <section className="doacao">
      <h2>{titulo}</h2>
      <div className="qr" role="img" aria-label={`QR Code ${titulo}`} dangerouslySetInnerHTML={{ __html: svg }} />
      <button className="btn primary" onClick={copiar} aria-label={rotulo}>
        {ok ? tr('Copiado!') : tr('Copiar')}
      </button>
      <p className="muted">{nota}</p>
      <div role="status">
        {ok === false && (
          <>
            <p>{tr('Não deu para copiar. Selecione o texto abaixo.')}</p>
            <p className="muted codigo">{codigo}</p>
          </>
        )}
      </div>
    </section>
  )
}

export default function Support() {
  const pix = useMemo(() => pixPayload(), [])
  return (
    <Page title={tr('Apoiar o projeto')}>
      <p className="apoio-texto">{tr('O TimerBJJ é gratuito e nada é bloqueado. Se ele ajuda o seu treino, uma doação de qualquer valor ajuda a manter e melhorar o projeto.')}</p>
      <div className="doacoes">
        <Doacao titulo="Pix" codigo={pix} qr={pix} rotulo={tr('Copiar código Pix')} nota={tr('Recebedor: James Oliveira')} />
        <Doacao titulo="Bitcoin" codigo={BTC} qr={`bitcoin:${BTC}`} rotulo={tr('Copiar endereço Bitcoin')} nota={`${BTC.slice(0, 8)}…${BTC.slice(-6)}`} />
      </div>
    </Page>
  )
}
