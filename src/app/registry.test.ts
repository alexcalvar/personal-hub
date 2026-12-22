import { expect, test } from 'vitest'
import { modules } from './registry'

test.each(['id', 'path'] as const)('no hay dos módulos con el mismo %s', (key) => {
  const values = modules.map((module) => module[key])
  expect(new Set(values).size).toBe(values.length)
})
