import { render } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { modules as registry } from '../app/registry'
import { createRoutes } from '../app/router'

/** Monta el portal en una URL concreta, con un router en memoria. */
export function renderApp(url = '/', modules = registry) {
  const router = createMemoryRouter(createRoutes(modules), {
    initialEntries: [url],
  })
  return render(<RouterProvider router={router} />)
}
