import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { TESTIMONIOS } from '../data/testimonios'

export default function Experiencias() {
  const [indice, setIndice] = useState(0)
  const [, setAncho] = useState(0)
  const ventana = useRef(null)
  const pista = useRef(null)

  const medir = () => {
    const tarjetas = pista.current?.children
    if (!tarjetas?.length) return { paso: 0, maximo: 0 }
    const paso = tarjetas.length > 1 ? tarjetas[1].offsetLeft - tarjetas[0].offsetLeft : tarjetas[0].offsetWidth
    if (!paso) return { paso: 0, maximo: 0 }
    const visibles = Math.max(1, Math.floor(ventana.current.clientWidth / paso))
    return { paso, maximo: Math.max(0, tarjetas.length - visibles) }
  }

  useLayoutEffect(() => {
    const { paso, maximo } = medir()
    pista.current.style.transform = `translateX(${-Math.min(indice, maximo) * paso}px)`
  })

  useEffect(() => {
    const alRedimensionar = () => setAncho(window.innerWidth)
    window.addEventListener('resize', alRedimensionar)
    return () => window.removeEventListener('resize', alRedimensionar)
  }, [])

  const anterior = () => {
    const { maximo } = medir()
    setIndice((actual) => {
      const posicion = Math.min(actual, maximo)
      return posicion > 0 ? posicion - 1 : maximo
    })
  }

  const siguiente = () => {
    const { maximo } = medir()
    setIndice((actual) => (Math.min(actual, maximo) < maximo ? Math.min(actual, maximo) + 1 : 0))
  }

  return (
    <section id="experiencias" className="max-w-7xl mx-auto py-12 px-6 bg-white">
      <h2 className="text-2xl font-bold text-center mb-8 text-[#4aad00]">Experiencias de Nuestros Usuarios</h2>
      <div className="exp-wrap">
        <div ref={ventana} className="exp-viewport">
          <div ref={pista} className="exp-track">
            {TESTIMONIOS.map((testimonio) => (
              <article key={testimonio.nombre} className="exp-card">
                <img src={testimonio.foto} alt={testimonio.nombre} loading="lazy" />
                <h3>{testimonio.nombre}</h3>
                <p>{testimonio.comentario}</p>
              </article>
            ))}
          </div>
        </div>
        <button type="button" className="exp-arrow exp-arrow--prev" aria-label="Testimonio anterior" onClick={anterior}>
          <FaChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="exp-arrow exp-arrow--next" aria-label="Testimonio siguiente" onClick={siguiente}>
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
