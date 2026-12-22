import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Wallet } from 'lucide-react'
import { lazy, type ComponentType } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import type { HubModule } from '../shared/modules/HubModule'
import { renderApp } from '../test/renderApp'

afterEach(() => vi.restoreAllMocks())

function fakeModule(load: () => Promise<{ default: ComponentType }>): HubModule {
  return {
    id: 'fake',
    name: 'Falso',
    description: 'Módulo de prueba',
    path: '/falso',
    icon: Wallet,
    Screen: lazy(load),
  }
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))

test('la shell muestra el menú con los módulos', () => {
  renderApp()
  expect(menu().getByRole('link', { name: 'Finanzas' })).toHaveAttribute('href', '/finanzas')
})

test('se puede navegar a un módulo desde el menú', async () => {
  renderApp()
  await userEvent.click(menu().getByRole('link', { name: 'Finanzas' }))
  expect(await screen.findByRole('heading', { name: 'Finanzas' })).toBeInTheDocument()
})

test('muestra un indicador mientras se carga el módulo', () => {
  renderApp('/falso', [fakeModule(() => new Promise(() => {}))])
  expect(screen.getByRole('status')).toHaveTextContent('Cargando')
})

test('un módulo que falla no rompe la shell', async () => {
  // React y el router escriben el error en consola; aquí es esperado
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  renderApp('/falso', [fakeModule(() => Promise.reject(new Error('fallo de red')))])
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  expect(menu().getByRole('link', { name: 'Falso' })).toBeInTheDocument()
})

test.each(['/no-existe', '/finanzas/no-existe'])('muestra la 404 en %s', async (url) => {
  renderApp(url)
  expect(
    await screen.findByRole('heading', { name: 'Página no encontrada' }),
  ).toBeInTheDocument()
})
