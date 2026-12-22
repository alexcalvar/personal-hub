import { Suspense } from 'react'
import type { RouteObject } from 'react-router'
import { Loading } from '../shared/components/Loading'
import { ModuleError } from '../shared/components/ModuleError'
import { NotFound } from '../shared/components/NotFound'
import type { HubModule } from '../shared/modules/HubModule'
import { Layout } from './layout/Layout'
import { HomePage } from './pages/HomePage'

/** Recibe los módulos como parámetro para poder probar con módulos falsos. */
export function createRoutes(modules: HubModule[]): RouteObject[] {
  return [
    {
      path: '/',
      element: <Layout modules={modules} />,
      children: [
        { index: true, element: <HomePage modules={modules} /> },
        ...modules.map(({ id, path, Screen }) => ({
          // El "/*" deja que el módulo defina sus propias subrutas
          path: `${path}/*`,
          // Si el módulo falla, el error se queda aquí y el menú sigue en pie
          errorElement: <ModuleError />,
          element: (
            // Suspense muestra el fallback mientras se descarga el código
            <Suspense key={id} fallback={<Loading />}>
              <Screen />
            </Suspense>
          ),
        })),
        { path: '*', element: <NotFound /> },
      ],
    },
  ]
}
