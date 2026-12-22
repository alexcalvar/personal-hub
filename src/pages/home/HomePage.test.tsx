import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { renderApp } from '../../test/renderApp'
import { modules } from '../../app/registry'

const main = () => within(screen.getByRole('main'))

test('la home lista los módulos del registro', () => {
  renderApp()
  for (const { name, path } of modules) {
    expect(main().getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', path)
  }
  const list = main().getByRole('list', { name: 'Módulos' })
  expect(within(list).getAllByRole('listitem')).toHaveLength(modules.length)
})

test('una tarjeta lleva a su módulo', async () => {
  renderApp()
  await userEvent.click(main().getByRole('link', { name: /Finanzas/ }))
  expect(await screen.findByRole('heading', { name: 'Finanzas' })).toBeInTheDocument()
})

test('los módulos futuros se anuncian sin enlace', () => {
  renderApp()
  const list = main().getByRole('list', { name: 'Próximamente' })
  expect(within(list).getByRole('heading', { name: 'Deporte' })).toBeInTheDocument()
  expect(within(list).queryByRole('link')).not.toBeInTheDocument()
})
