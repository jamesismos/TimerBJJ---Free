// Gera o "Pix copia e cola" (BR Code estático, sem valor definido).
export const PIX = { key: 'c23396a1-9c0e-4795-919e-d48e528074f2', name: 'JAMES OLIVEIRA', city: 'GUANHAES' }
export const BTC = 'bc1qzewr447fjwln66es26qdzkwmpqy3ukfvs89nnz'

const campo = (id: string, v: string) => id + String(v.length).padStart(2, '0') + v

export function crc16(s: string): string {
  let crc = 0xffff
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8
    for (let b = 0; b < 8; b++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function pixPayload(p = PIX): string {
  const base =
    campo('00', '01') +
    campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', p.key)) +
    campo('52', '0000') +
    campo('53', '986') +
    campo('58', 'BR') +
    campo('59', p.name) +
    campo('60', p.city) +
    campo('62', campo('05', '***')) +
    '6304'
  return base + crc16(base)
}
