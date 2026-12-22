import { Route, Routes } from 'react-router'
import { NotFound } from '../../../shared/components/NotFound'

// Rutas internas del módulo, relativas a /calendario
export default function CalendarioPage() {
  return (
    <Routes>
      <Route
        index
        element={
          <>
            <h1>Calendario</h1>
            <p>Módulo en construcción.</p>
          </>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
