import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AvisoContext } from './contextos'

export default function AvisoProvider({ children }) {
  const [mensaje, setMensaje] = useState('')
  const [visible, setVisible] = useState(false)
  const temporizador = useRef(null)

  const mostrar = useCallback((texto) => {
    setMensaje(texto)
    setVisible(true)
    clearTimeout(temporizador.current)
    temporizador.current = setTimeout(() => setVisible(false), 3000)
  }, [])

  useEffect(() => () => clearTimeout(temporizador.current), [])

  const valor = useMemo(() => ({ mostrar }), [mostrar])

  return (
    <AvisoContext.Provider value={valor}>
      {children}
      <div className={`toast${visible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {mensaje}
      </div>
    </AvisoContext.Provider>
  )
}
