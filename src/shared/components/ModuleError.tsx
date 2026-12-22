export function ModuleError() {
  return (
    <div role="alert">
      <h1>No se ha podido mostrar el módulo</h1>
      <p>El resto del portal sigue funcionando.</p>
      {/* Recarga completa: React.lazy recuerda una descarga fallida y no la reintenta */}
      <button type="button" onClick={() => window.location.reload()}>
        Recargar
      </button>
    </div>
  )
}
