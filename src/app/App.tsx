import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { modules } from './registry'
import { createRoutes } from './router'

const router = createBrowserRouter(createRoutes(modules))

export function App() {
  return <RouterProvider router={router} />
}
