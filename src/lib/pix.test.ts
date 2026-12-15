import { describe, expect, it } from 'vitest'
import { PIX, crc16, pixPayload } from './pix'

describe('pix', () => {
  it('CRC16-CCITT do valor de referência', () => expect(crc16('123456789')).toBe('29B1'))
  it('payload tem a chave e termina com o próprio CRC', () => {
    const p = pixPayload()
    expect(p).toContain(PIX.key)
    expect(p.slice(-4)).toBe(crc16(p.slice(0, -4)))
  })
})
