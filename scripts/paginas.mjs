// Depois do build, cria uma página por idioma com título, descrição e texto próprios, e o sitemap.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://timerbjj.vercel.app'
const P = JSON.parse(readFileSync(new URL('./paginas.json', import.meta.url), 'utf8'))
const base = readFileSync('dist/index.html', 'utf8')
const url = (l) => SITE + (l === 'pt' ? '/' : `/${l}/`)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const alternates = [...Object.keys(P).map((l) => [P[l].h, url(l)]), ['x-default', url('en')]]

for (const [l, p] of Object.entries(P)) {
  const dados = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'TimerBJJ', url: url(l), description: p.d, inLanguage: p.h, applicationCategory: 'SportsApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@type': 'Person', name: 'James Oliveira', url: 'https://www.instagram.com/jamesoliveiramg/' } },
  ]
  const head = [
    `<title>${esc(p.t)}</title>`,
    `<meta name="description" content="${esc(p.d)}" />`,
    `<link rel="canonical" href="${url(l)}" />`,
    ...alternates.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}" />`),
    `<meta property="og:type" content="website" /><meta property="og:site_name" content="TimerBJJ" />`,
    `<meta property="og:title" content="${esc(p.t)}" /><meta property="og:description" content="${esc(p.d)}" />`,
    `<meta property="og:url" content="${url(l)}" /><meta property="og:image" content="${SITE}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
  const sobre = `<section id="sobre"><div><h2>${esc(p.h2)}</h2>${p.p.map((x) => `<p>${esc(x)}</p>`).join('')}${p.q
    .map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`)
    .join('')}<p>${esc(p.by)} <a href="https://www.instagram.com/jamesoliveiramg/" rel="noopener">@jamesoliveiramg</a></p></div></section>`
  const html = base
    .replace('<html lang="pt-BR">', `<html lang="${p.h}">`)
    .replace(/<title>.*?<\/title>/, head)
    .replace('<!--sobre-->', sobre)
  if (l !== 'pt') mkdirSync(`dist/${l}`, { recursive: true })
  writeFileSync(l === 'pt' ? 'dist/index.html' : `dist/${l}/index.html`, html)
}

const linhas = Object.keys(P).map((l) => `  <url><loc>${url(l)}</loc>${alternates.map(([h, u]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join('')}</url>`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${linhas.join('\n')}\n</urlset>\n`)
console.log('páginas:', Object.keys(P).join(', '))
