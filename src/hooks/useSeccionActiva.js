import { useEffect, useState } from 'react'

export default function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(ids[0])
  const clave = ids.join(',')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setActiva(entrada.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    clave.split(',').forEach((id) => {
      const elemento = document.getElementById(id)
      if (elemento) observador.observe(elemento)
    })
    return () => observador.disconnect()
  }, [clave])

  return activa
}
