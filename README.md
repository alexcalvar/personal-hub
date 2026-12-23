# personal-hub

Portal web con una página de inicio y módulos independientes.

## Puesta en marcha

```bash
nvm use
npm install
npm run dev     # http://localhost:5173
```

## Backend de Finanzas

El módulo Finanzas llama a `fintrack` en `http://localhost:8080/fintrack/api/v1`. Para usar otra URL, copiar
`.env.example` a `.env.local`. El backend solo admite por CORS el origen `http://localhost:5173`.

## Comprobaciones

```bash
npm run lint
npm test
npm run build
```

## Estructura

```
src/
├── app/        la shell: router, registro de módulos y layout
├── modules/    un directorio por módulo; index.ts exporta su HubModule
├── pages/      páginas del portal (inicio)
├── shared/     lo que usan varias partes (componentes, tipos)
└── test/       configuración y utilidades de test
```

Dentro de un módulo se crean, cuando hagan falta, `api/`, `components/`, `hooks/`, `pages/` y `types.ts`.

Dependencias permitidas (las comprueba `npm run lint`): `app` importa de `modules`, `pages` y
`shared`; `modules` y `pages` solo de `shared`; un módulo nunca importa de otro.

## Añadir un módulo

1. Crear `src/modules/<nombre>/` con su pantalla en `pages/` y un `index.ts`.
2. Registrarlo en `src/app/registry.ts`.
