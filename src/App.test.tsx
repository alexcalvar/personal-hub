import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('muestra el nombre del portal', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Personal Hub' })).toBeInTheDocument()
})
