import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { renderApp } from '../../test/renderApp'
import { modules } from '../modules'

const main = () => within(screen.getByRole('main'))

test('la home lista los módulos del registro', () => {
  renderApp()
  for (const { name, path } of modules) {
    expect(main().getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', path)
  }
  expect(main().getAllByRole('listitem')).toHaveLength(modules.length)
})

test('una tarjeta lleva a su módulo', async () => {
  renderApp()
  await userEvent.click(main().getByRole('link', { name: /Finanzas/ }))
  expect(await screen.findByRole('heading', { name: 'Finanzas' })).toBeInTheDocument()
})
