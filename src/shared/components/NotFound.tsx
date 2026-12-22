import { Link } from 'react-router'

export function NotFound() {
  return (
    <>
      <h1>Página no encontrada</h1>
      <p>
        La dirección no existe. <Link to="/">Volver al inicio</Link>
      </p>
    </>
  )
}
