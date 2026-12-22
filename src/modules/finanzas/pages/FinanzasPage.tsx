import { Route, Routes } from 'react-router'
import { NotFound } from '../../../shared/components/NotFound'

// Rutas internas del módulo, relativas a /finanzas
export default function FinanzasPage() {
  return (
    <Routes>
      <Route
        index
        element={
          <>
            <h1>Finanzas</h1>
            <p>Módulo en construcción.</p>
          </>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
