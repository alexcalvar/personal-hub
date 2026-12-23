import { FilePlus, List, PiggyBank, Scale, Search, Tags, Wallet } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Orbit } from '../../../shared/components/Orbit'
import orbit from '../../../shared/components/Orbit.module.css'
import { getCategories } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Category } from '../types'
import { BalancePanel } from './BalancePanel'
import { CategoriesPanel } from './CategoriesPanel'
import { CreatePanel } from './CreatePanel'
import { DetailPanel } from './DetailPanel'
import { DifferencePanel } from './DifferencePanel'
import styles from './finanzas.module.css'
import { ListPanel } from './ListPanel'

/** Una opción por endpoint del backend. El orden decide su hueco; la quinta va arriba y la sexta abajo. */
const OPTIONS = [
  { id: 'list', name: 'Movimientos', title: 'Buscar movimientos', icon: List },
  { id: 'create', name: 'Nueva', title: 'Nueva transacción', icon: FilePlus },
  { id: 'detail', name: 'Detalle', title: 'Detalle de una transacción', icon: Search },
  { id: 'balance', name: 'Saldo', title: 'Dinero actual', icon: PiggyBank },
  { id: 'difference', name: 'Diferencial', title: 'Diferencial entre fechas', icon: Scale },
  { id: 'categories', name: 'Categorías', title: 'Categorías', icon: Tags },
] as const

type OptionId = (typeof OPTIONS)[number]['id']

export function FinanzasHome() {
  const [openId, setOpenId] = useState<OptionId>()
  const categories = useRequest<Category[]>()
  const loadCategories = categories.run
  const panel = useRef<HTMLElement>(null)
  const open = OPTIONS.find((option) => option.id === openId)

  // Las categorías se piden al abrir una opción que las usa
  useEffect(() => {
    if (!openId) return
    if (openId === 'list' || openId === 'create' || openId === 'detail' || openId === 'categories') {
      void loadCategories(getCategories)
    }
    panel.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }, [openId, loadCategories])

  return (
    <>
      <Orbit
        label="Opciones de Finanzas"
        center={
          <div className={styles.hub}>
            <Wallet size={48} aria-hidden="true" />
            <h1>Finanzas</h1>
          </div>
        }
        items={OPTIONS.map(({ id, name, icon: Icon }) => ({
          key: id,
          color: '#2dd4bf',
          content: (
            <button
              type="button"
              className={orbit.node}
              aria-expanded={openId === id}
              // Pulsar la opción abierta la cierra
              onClick={() => setOpenId(openId === id ? undefined : id)}
            >
              <Icon size={28} aria-hidden="true" />
              <span className={orbit.name}>{name}</span>
            </button>
          ),
        }))}
      />

      {open && (
        <section ref={panel} className={styles.panel} aria-labelledby="panel-title">
          <h2 id="panel-title">{open.title}</h2>
          {(open.id === 'list' || open.id === 'create' || open.id === 'detail') && categories.error && (
            <p role="alert">No se han podido cargar las categorías.</p>
          )}
          {open.id === 'balance' && <BalancePanel />}
          {open.id === 'difference' && <DifferencePanel />}
          {open.id === 'list' && <ListPanel categories={categories.data ?? []} />}
          {open.id === 'create' && <CreatePanel categories={categories.data ?? []} />}
          {open.id === 'detail' && <DetailPanel categories={categories.data ?? []} />}
          {open.id === 'categories' && (
            <CategoriesPanel
              categories={categories.data}
              error={categories.error}
              loading={categories.loading}
            />
          )}
        </section>
      )}
    </>
  )
}
