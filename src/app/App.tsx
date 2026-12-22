import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { modules } from './modules'
import { createRoutes } from './routes'

const router = createBrowserRouter(createRoutes(modules))

export function App() {
  return <RouterProvider router={router} />
}
