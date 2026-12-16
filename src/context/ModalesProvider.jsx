import { useCallback, useEffect, useMemo, useState } from 'react'
import { ModalesContext } from './contextos'

export default function ModalesProvider({ children }) {
  const [pila, setPila] = useState([])

  const abrir = useCallback((id) => {
    setPila((actual) => (actual.includes(id) ? actual : [...actual, id]))
  }, [])

  const cerrar = useCallback((id) => {
    setPila((actual) => actual.filter((abierto) => abierto !== id))
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', pila.length > 0)
    if (!pila.length) return undefined
    const alPresionar = (evento) => {
      if (evento.key === 'Escape') cerrar(pila[pila.length - 1])
    }
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [pila, cerrar])

  const valor = useMemo(
    () => ({ abrir, cerrar, estaAbierto: (id) => pila.includes(id) }),
    [abrir, cerrar, pila],
  )

  return <ModalesContext.Provider value={valor}>{children}</ModalesContext.Provider>
}
