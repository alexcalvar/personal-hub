# Sprint 1: shell del portal

Rama: `feature/sprint-1` (desde `develop`).

## Meta

Un portal navegable en el que añadir un módulo sea crear su carpeta y registrarlo en una línea.

## Pasos (un commit cada uno)

| # | Paso | Hecho cuando |
|---|---|---|
| 1 | Limpiar la plantilla, `strict`, `.nvmrc`, quitar devtools | `npm run build` y `npm run lint` pasan |
| 2 | Configurar Vitest y Testing Library | `npm test` ejecuta una prueba |
| 3 | Contrato `HubModule`, `registry.ts` y Finanzas de relleno | El módulo cumple el tipo |
| 4 | React Router y layout con cabecera | `/finanzas` carga de forma perezosa |
| 5 | Página de inicio con los módulos | Hay un acceso por módulo registrado |
| 6 | Página 404 | Una URL inexistente la muestra |
| 7 | Integración continua (GitHub Actions) | Cada PR ejecuta lint, tests y build |

Las pruebas de cada funcionalidad van en su mismo paso.

## Decisiones

- **Subrutas:** cada módulo gestiona sus propias rutas bajo su `path`, sin tocar la shell.
- **Fallos de carga:** indicador "Cargando…" y un *error boundary* por módulo.
- **Diseño:** mínimo, en tema oscuro con los colores del logo. Se rehará al elegir la librería de componentes.
- **Navegación:** sin menú de módulos; se entra desde el inicio y la cabecera devuelve a él.
- **Inicio:** módulos Finanzas y Calendario (de relleno); logo en el centro y módulos en panal, con color propio; los futuros, atenuados como "Próximamente".
- **Móvil:** adaptación básica; en pantallas estrechas, logo arriba y módulos debajo.
- **Herramientas:** Node 26, CSS Modules, `lucide-react`.
- **Idioma:** interfaz en español, código en inglés (salvo nombres de módulo).

## Criterios

- TypeScript estricto, sin `any`; ESLint sin errores; build y tests en verde.
- Componentes funcionales y hooks.
- Cada dependencia añadida se justifica.

## Fuera del sprint

Llamadas a la API, tipos desde OpenAPI, TanStack Query, librería de componentes,
pantallas reales de Finanzas y cambios en el backend.
