import {formatDuration} from './format.js'

export type Clip = {start: number; end: number}

function timestamp(text: string): number | undefined {
  const parts = text.trim().split(':')
  if (parts.length > 3 || !/^\d+$/.test(parts[0]) || !parts.slice(1).every(p => /^[0-5]\d$/.test(p))) {
    return undefined
  }
  const seconds = parts.reduce((total, part) => total * 60 + Number(part), 0)
  return Number.isSafeInteger(seconds) ? seconds : undefined
}

export function parseClip(value: string): Clip | string {
  const bounds = value.split(/[-–—]/)
  const start = timestamp(bounds[0])
  const end = timestamp(bounds[1] ?? '')
  if (bounds.length !== 2 || start === undefined || end === undefined) {
    return 'Enter a start and end, e.g. 1:20:00-1:22:30 (or 80-150 in seconds).'
  }
  if (end <= start) return 'End time must be after start time.'
  return {start, end}
}

export function clipLabel({start, end}: Clip): string {
  return `${formatDuration(start) || '0:00'}-${formatDuration(end)}`
}

export function clipProblem(clip: Clip, duration?: number): string | undefined {
  if (duration && duration > 0 && clip.end > duration) {
    return `The video ends at ${formatDuration(Math.floor(duration)) || '0:00'}. Choose an earlier end time.`
  }
}
