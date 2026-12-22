import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Wallet } from 'lucide-react'
import { lazy, type ComponentType } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import type { HubModule } from '../shared/types/HubModule'
import { renderApp } from '../test/renderApp'

afterEach(() => vi.restoreAllMocks())

function fakeModule(load: () => Promise<{ default: ComponentType }>): HubModule {
  return {
    id: 'fake',
    name: 'Falso',
    description: 'Módulo de prueba',
    path: '/falso',
    icon: Wallet,
    color: '#000',
    Screen: lazy(load),
  }
}

test('la shell muestra la cabecera con un enlace al inicio', () => {
  renderApp()
  expect(screen.getByRole('link', { name: 'Personal Hub' })).toHaveAttribute('href', '/')
})

test('se puede volver al inicio desde un módulo', async () => {
  renderApp('/finanzas')
  await userEvent.click(screen.getByRole('link', { name: 'Personal Hub' }))
  expect(screen.getByRole('link', { name: /Finanzas/ })).toBeInTheDocument()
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
  expect(screen.getByRole('link', { name: 'Personal Hub' })).toBeInTheDocument()
})

test.each(['/no-existe', '/finanzas/no-existe'])('muestra la 404 en %s', async (url) => {
  renderApp(url)
  expect(
    await screen.findByRole('heading', { name: 'Página no encontrada' }),
  ).toBeInTheDocument()
})

test('el módulo Calendario se abre en su ruta', async () => {
  renderApp('/calendario')
  expect(await screen.findByRole('heading', { name: 'Calendario' })).toBeInTheDocument()
})
