import { useCallback, useMemo, useState } from 'react'
import { CarritoContext } from './contextos'
import { PLANES_POR_ID } from '../data/planes'

const sumar = (ids) => ids.reduce((total, id) => total + PLANES_POR_ID[id].precio, 0)

export default function CarritoProvider({ children }) {
  const [items, setItems] = useState([])
  const [version, setVersion] = useState(0)
  const [agregados, setAgregados] = useState(0)
  const [pendientes, setPendientes] = useState([])

  const agregar = useCallback((id) => {
    if (!PLANES_POR_ID[id]) return
    setItems((actuales) => [...actuales, id])
    setVersion((v) => v + 1)
    setAgregados((n) => n + 1)
  }, [])

  const eliminar = useCallback((indices) => {
    const seleccion = new Set(indices)
    setItems((actuales) => actuales.filter((_, indice) => !seleccion.has(indice)))
    setVersion((v) => v + 1)
  }, [])

  const confirmarCompra = useCallback(() => {
    eliminar(pendientes)
    setPendientes([])
  }, [eliminar, pendientes])

  const valor = useMemo(
    () => ({
      items,
      version,
      agregados,
      total: sumar(items),
      pendientes,
      totalPendiente: sumar(pendientes.map((indice) => items[indice]).filter(Boolean)),
      agregar,
      eliminar,
      prepararCompra: setPendientes,
      confirmarCompra,
    }),
    [items, version, agregados, pendientes, agregar, eliminar, confirmarCompra],
  )

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}
