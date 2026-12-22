import { expect, test } from 'vitest'
import { getGreeting } from './greeting'

test.each([
  [5, 'Buenas noches'],
  [6, 'Buenos días'],
  [13, 'Buenas tardes'],
  [21, 'Buenas noches'],
])('a las %i h saluda con "%s"', (hour, greeting) => {
  expect(getGreeting(new Date(2026, 0, 1, hour))).toBe(greeting)
})
