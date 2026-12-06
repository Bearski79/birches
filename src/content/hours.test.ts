import { describe, expect, it } from 'vitest'
import { defaultSettings } from './defaults'
import { closedDays, describeDays, dinnerDays, openDays, openingHoursSpecification } from './hours'

describe('day wording', () => {
  it('describes the current hours', () => {
    expect(openDays(defaultSettings.hours)).toBe('Wednesday to Saturday')
    expect(closedDays(defaultSettings.hours)).toBe('Sunday to Tuesday')
    expect(dinnerDays(defaultSettings.hours)).toBe('Friday and Saturday')
  })

  it('handles single days, gaps and every day', () => {
    expect(describeDays(['Monday'])).toBe('Monday')
    expect(describeDays(['Monday', 'Wednesday', 'Thursday', 'Friday'])).toBe('Monday and Wednesday to Friday')
    expect(describeDays(['Saturday', 'Sunday', 'Monday'])).toBe('Saturday to Monday')
    expect(describeDays(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])).toBe('every day')
    expect(describeDays([])).toBe('')
  })
})

describe('openingHoursSpecification', () => {
  it('turns each session into 24-hour opening times', () => {
    const spec = openingHoursSpecification([
      { day: 'Friday', time: '10:30am to 3pm, 6pm to 10pm' },
      { day: 'Sunday', time: 'Closed' },
    ])
    expect(spec).toEqual([
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Friday', opens: '10:30', closes: '15:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Friday', opens: '18:00', closes: '22:00' },
    ])
  })

  it('skips wording it cannot read rather than guessing', () => {
    expect(openingHoursSpecification([{ day: 'Monday', time: 'By appointment' }])).toEqual([])
  })
})
