import { useEffect, useRef } from 'react'
import { useModales } from '../context/contextos'

export default function Modal({ id, tituloId, className = '', panelClassName = '', children }) {
  const { estaAbierto, cerrar } = useModales()
  const abierto = estaAbierto(id)
  const panel = useRef(null)

  useEffect(() => {
    if (abierto) panel.current?.focus({ preventScroll: true })
  }, [abierto])

  return (
    <div
      id={id}
      className={`overlay ${className}${abierto ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={tituloId}
      aria-hidden={!abierto}
      inert={!abierto}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) cerrar(id)
      }}
    >
      <div ref={panel} tabIndex={-1} className={`overlay-panel ${panelClassName}`}>
        {children}
      </div>
    </div>
  )
}

export function BotonCerrar({ id }) {
  const { cerrar } = useModales()
  return (
    <button type="button" className="close-x" aria-label="Cerrar" onClick={() => cerrar(id)}>
      &times;
    </button>
  )
}
