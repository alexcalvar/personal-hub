import { Route, Routes } from 'react-router'
import { NotFound } from '../../../shared/components/NotFound'
import { FinanzasHome } from '../components/FinanzasHome'

// Rutas internas del módulo, relativas a /finanzas
export default function FinanzasPage() {
  return (
    <Routes>
      <Route index element={<FinanzasHome />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
