import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { FinanzasHome } from './FinanzasHome'

const fetchMock = vi.fn<typeof fetch>()
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })

const categories = [{ id: 3, name: 'Comida', description: null }]
const emptyPage = { content: [], page: 0, size: 20, totalElements: 0, totalPages: 0 }
const created = {
  id: 7,
  date: '2026-12-01',
  amount: 12.5,
  description: 'Pan',
  category: 'Comida',
  type: 'EXPENSE',
  status: 'CONFIRMED',
  source: 'MANUAL',
  createdAt: '2026-12-01T10:00:00',
  image: null,
}

beforeEach(() => vi.stubGlobal('fetch', fetchMock))
afterEach(() => {
  vi.unstubAllGlobals()
  fetchMock.mockReset()
})

const open = (name: string) => userEvent.click(screen.getByRole('button', { name }))

test('una opción se abre y se cierra al pulsarla', async () => {
  render(<FinanzasHome />)
  await open('Detalle')
  expect(screen.getByRole('heading', { name: 'Detalle de una transacción' })).toBeInTheDocument()
  await open('Detalle')
  expect(
    screen.queryByRole('heading', { name: 'Detalle de una transacción' }),
  ).not.toBeInTheDocument()
})

test('crear envía los datos del formulario', async () => {
  fetchMock.mockImplementation(async (_url, init) =>
    init?.method === 'POST' ? json(created, 201) : json(categories),
  )
  render(<FinanzasHome />)
  await open('Nueva')
  await userEvent.type(screen.getByLabelText('Importe (€)'), '12.5')
  await userEvent.type(screen.getByLabelText('Descripción'), 'Pan')
  await userEvent.selectOptions(
    screen.getByLabelText('Categoría'),
    await screen.findByRole('option', { name: 'Comida' }),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(await screen.findByText('Transacción guardada.')).toBeInTheDocument()
  const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')!
  expect(post[0]).toMatch(/\/transactions$/)
  expect(JSON.parse(post[1]!.body as string)).toMatchObject({
    amount: 12.5,
    description: 'Pan',
    type: 'EXPENSE',
    categoryId: 3,
  })
})

test('la búsqueda envía solo los filtros rellenos', async () => {
  fetchMock.mockImplementation(async (url) =>
    json(String(url).endsWith('/categories') ? categories : emptyPage),
  )
  render(<FinanzasHome />)
  await open('Movimientos')
  await userEvent.selectOptions(screen.getByLabelText('Tipo'), 'INCOME')
  await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))

  expect(await screen.findByText('No hay transacciones con esos filtros.')).toBeInTheDocument()
  const url = new URL(String(fetchMock.mock.lastCall![0]))
  expect(Object.fromEntries(url.searchParams)).toEqual({ type: 'INCOME', size: '20', page: '0' })
})

const page = { ...emptyPage, content: [created], totalElements: 1, totalPages: 1 }

function backend(detail: () => Response) {
  fetchMock.mockImplementation(async (url) => {
    const { pathname } = new URL(String(url))
    if (pathname.endsWith('/categories')) return json(categories)
    return pathname.endsWith('/transactions') ? json(page) : detail()
  })
}

test('el detalle se elige de un listado filtrable por categoría', async () => {
  backend(() => json(created))
  render(<FinanzasHome />)
  await open('Detalle')
  await userEvent.selectOptions(
    screen.getByLabelText('Categoría'),
    await screen.findByRole('option', { name: 'Comida' }),
  )
  expect(String(fetchMock.mock.lastCall![0])).toContain('/transactions?category=Comida')

  await userEvent.click(await screen.findByRole('button', { name: /Pan/ }))
  expect(await screen.findByText('Manual')).toBeInTheDocument()
  expect(String(fetchMock.mock.lastCall![0])).toMatch(/\/transactions\/7$/)
})

test('muestra el detalle del error que devuelve el backend', async () => {
  backend(() => json({ detail: 'Transaction 7 not found' }, 404))
  render(<FinanzasHome />)
  await open('Detalle')
  await userEvent.click(await screen.findByRole('button', { name: /Pan/ }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Transaction 7 not found')
})

test('avisa si no hay conexión con el servidor', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
  render(<FinanzasHome />)
  await open('Categorías')
  expect(await screen.findByRole('alert')).toHaveTextContent('No se ha podido conectar')
})

test('el saldo actual se pide al abrirlo', async () => {
  fetchMock.mockImplementation(async () => json({ amount: 1069.5 }))
  render(<FinanzasHome />)
  await open('Saldo')
  expect(await screen.findByText(/1069,50/)).toBeInTheDocument()
  expect(String(fetchMock.mock.lastCall![0])).toMatch(/\/balance$/)
})

test('el diferencial se calcula para el rango elegido', async () => {
  fetchMock.mockImplementation(async () =>
    json({ totalIncome: 100, totalExpense: 130, balance: -30 }),
  )
  render(<FinanzasHome />)
  await open('Diferencial')
  expect(fetchMock).not.toHaveBeenCalled()

  await userEvent.type(screen.getByLabelText('Desde'), '2026-01-01')
  await userEvent.type(screen.getByLabelText('Hasta'), '2026-01-31')
  await userEvent.click(screen.getByRole('button', { name: 'Calcular' }))
  expect(String(fetchMock.mock.lastCall![0])).toMatch(
    /summary\?startDate=2026-01-01&endDate=2026-01-31$/,
  )
  expect(await screen.findByText(/-30,00/)).toBeInTheDocument()
})
