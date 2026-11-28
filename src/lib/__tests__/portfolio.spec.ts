import { describe, expect, it } from 'vitest'
import { cases } from '@/data/cases'
import { legacySection } from '../legacy'

describe('legacy anchors', () => {
  it('maps old featured project links to their matching single-page sections', () => {
    expect(legacySection('projects/', '#project-9')).toBe('geopalm')
    expect(legacySection('projects', '#project-3')).toBe('lion-parcel')
    expect(legacySection('projects', '#lionscope')).toBe('lionscope')
  })
  it('routes the old site sections without mapping inherited property names', () => {
    expect(legacySection('projects', '#toString')).toBe('work')
    expect(legacySection('experience/', '')).toBe('experience')
    expect(legacySection('contact', '')).toBe('contact')
    expect(legacySection('', '#work')).toBeUndefined()
  })
  it('uses unique project anchors and retains the public project URL', () => {
    expect(new Set(cases.map((study) => study.id)).size).toBe(cases.length)
    expect(cases.find((study) => study.id === 'lionscope')?.link?.href).toBe(
      'https://github.com/risyadul/Lionscope',
    )
  })
})
