import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { renderApp } from '../../test/renderApp'
import { modules } from '../../app/registry'

const main = () => within(screen.getByRole('main'))

const items = () =>
  within(main().getByRole('list', { name: 'Módulos' })).getAllByRole('listitem')

test('la home lista los módulos del registro', () => {
  renderApp()
  for (const { name, path } of modules) {
    expect(main().getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', path)
  }
  expect(main().getAllByRole('link')).toHaveLength(modules.length)
})

test('un módulo del círculo abre su pantalla', async () => {
  renderApp()
  await userEvent.click(main().getByRole('link', { name: /Finanzas/ }))
  expect(await screen.findByRole('heading', { name: 'Finanzas' })).toBeInTheDocument()
})

test('los módulos futuros se anuncian sin enlace', () => {
  renderApp()
  const sport = items().find((item) => item.textContent.includes('Deporte'))
  expect(sport).toHaveTextContent('Próximamente')
  expect(within(sport!).queryByRole('link')).not.toBeInTheDocument()
})
