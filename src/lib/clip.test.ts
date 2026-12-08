import assert from 'node:assert/strict'
import test from 'node:test'
import {parseArgs} from './args.js'
import {clipProblem, parseClip} from './clip.js'

test('clip times in seconds, minutes or hours all select the same range', () => {
  for (const range of ['4800-4950', '80:00–82:30', '01:20:00 - 01:22:30']) {
    assert.deepEqual(parseArgs(['--cut', range, 'https://example.com/v']).clip, {start: 4800, end: 4950})
  }
  assert.deepEqual(parseArgs(['--cut=0-10']).clip, {start: 0, end: 10})
})

test('malformed, empty and reversed cuts cannot silently download the full video', () => {
  for (const range of ['', '00:60-2:00', '2:00-', '2:00-1:00', '3-3', '-1-5', '0-10-20']) {
    assert.equal(typeof parseClip(range), 'string')
    assert.ok(parseArgs(['--cut', range]).error)
  }
})

test('a range may end at the duration, or be selected before the duration is known', () => {
  const clip = {start: 0, end: 40}
  assert.ok(clipProblem(clip, 35))
  assert.equal(clipProblem(clip, 40), undefined)
  assert.equal(clipProblem(clip, undefined), undefined)
})
