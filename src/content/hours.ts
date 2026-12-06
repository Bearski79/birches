import type { HourRow } from './types'

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const isClosed = (time: string) => !time.trim() || /closed/i.test(time)

function sessions(time: string) {
  return isClosed(time) ? [] : time.split(',').map((part) => part.trim()).filter(Boolean)
}

function joinList(parts: string[]) {
  if (parts.length <= 1) return parts.join('')
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}

/** "Wednesday to Saturday", "Friday and Saturday", "Sunday to Tuesday" (runs wrap past Sunday). */
export function describeDays(days: string[]) {
  const picked = WEEK.map((day) => days.includes(day))
  if (!picked.some(Boolean)) return ''
  if (picked.every(Boolean)) return 'every day'

  const start = picked.findIndex((on, i) => on && !picked[(i + 6) % 7])
  const runs: string[][] = []
  for (let step = 0; step < 7; step++) {
    const i = (start + step) % 7
    if (!picked[i]) continue
    const prevOn = step > 0 && picked[(i + 6) % 7]
    if (prevOn) runs[runs.length - 1].push(WEEK[i])
    else runs.push([WEEK[i]])
  }

  const runText = runs.map((run) => {
    if (run.length === 1) return run[0]
    if (run.length === 2) return `${run[0]} and ${run[1]}`
    return `${run[0]} to ${run[run.length - 1]}`
  })
  return joinList(runText)
}

export const openDays = (hours: HourRow[]) =>
  describeDays(hours.filter((row) => !isClosed(row.time)).map((row) => row.day))

export const closedDays = (hours: HourRow[]) =>
  describeDays(hours.filter((row) => isClosed(row.time)).map((row) => row.day))

/** Days with a second (evening) session, e.g. "10:30am to 3pm, 6pm to 10pm". */
export const dinnerDays = (hours: HourRow[]) =>
  describeDays(hours.filter((row) => sessions(row.time).length > 1).map((row) => row.day))

function to24h(value: string) {
  const match = value.trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/)
  if (!match) return null
  let hour = Number(match[1]) % 12
  if (match[3] === 'pm') hour += 12
  return `${String(hour).padStart(2, '0')}:${match[2] ?? '00'}`
}

/** schema.org OpeningHoursSpecification entries; sessions that can't be parsed are skipped. */
export function openingHoursSpecification(hours: HourRow[]) {
  return hours.flatMap((row) =>
    sessions(row.time).flatMap((session) => {
      const [from, to] = session.split(/\s+to\s+|\s*[-–]\s*/).map(to24h)
      if (!from || !to) return []
      return [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: `https://schema.org/${row.day}`,
          opens: from,
          closes: to,
        },
      ]
    }),
  )
}
