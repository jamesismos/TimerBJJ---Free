import traducoes from './traducoes.json'

// O idioma vem do endereço (/en/, /es/, /fr/, /ja/). A raiz é português.
export type Lang = 'pt' | 'en' | 'es' | 'fr' | 'ja'
export const LANGS: { id: Lang; nome: string }[] = [
  { id: 'pt', nome: 'Português' },
  { id: 'en', nome: 'English' },
  { id: 'es', nome: 'Español' },
  { id: 'fr', nome: 'Français' },
  { id: 'ja', nome: '日本語' },
]
const CHAVE = 'tbjj.lang'
const dic = traducoes as Record<string, Record<string, string>>

const doEndereco = (): Lang => {
  if (typeof window === 'undefined') return 'pt'
  const a = window.location.pathname.split('/')[1]
  return LANGS.find((l) => l.id === a)?.id ?? 'pt'
}
export const lang: Lang = doEndereco()

/** Traduz um texto escrito em português. Textos do usuário passam sem mudança. */
export const tr = (pt: string): string => dic[lang]?.[pt] ?? pt

const pasta = (l: Lang) => (l === 'pt' ? '/' : `/${l}/`)

export function setLang(l: Lang) {
  try {
    localStorage.setItem(CHAVE, l)
  } catch {
    /* sem armazenamento: só muda de página */
  }
  window.location.href = pasta(l)
}

/** Quem já escolheu um idioma volta para ele ao abrir a raiz (por exemplo, pelo app instalado). */
export function redirecionarIdiomaSalvo() {
  try {
    const salvo = localStorage.getItem(CHAVE) as Lang | null
    if (salvo && salvo !== 'pt' && lang === 'pt' && LANGS.some((l) => l.id === salvo) && window.location.pathname === '/') {
      window.location.replace(pasta(salvo) + window.location.hash)
    }
  } catch {
    /* segue em português */
  }
}
