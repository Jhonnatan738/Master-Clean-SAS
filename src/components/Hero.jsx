import { useCallback, useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { SLIDES } from '../data/slides'

const DURACION_SLIDE = 10000
const DURACION_TRANSICION = 350

export default function Hero() {
  const [actual, setActual] = useState(0)
  const [cambiando, setCambiando] = useState(false)
  const [pausado, setPausado] = useState(false)
  const transicion = useRef(null)

  const avanzar = useCallback((paso) => {
    setCambiando(true)
    clearTimeout(transicion.current)
    transicion.current = setTimeout(() => {
      setActual((indice) => (indice + paso + SLIDES.length) % SLIDES.length)
      setCambiando(false)
    }, DURACION_TRANSICION)
  }, [])

  useEffect(() => {
    SLIDES.forEach((slide) =>
      slide.imagenes.forEach((src) => {
        new Image().src = src
      }),
    )
    return () => clearTimeout(transicion.current)
  }, [])

  useEffect(() => {
    if (pausado) return undefined
    const temporizador = setTimeout(() => avanzar(1), DURACION_SLIDE)
    return () => clearTimeout(temporizador)
  }, [actual, pausado, avanzar])

  const slide = SLIDES[actual]

  return (
    <section
      id="hero"
      className={`hero${cambiando ? ' is-swapping' : ''}`}
      aria-roledescription="carrusel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <button type="button" className="hero-arrow hero-arrow--prev" aria-label="Anterior" onClick={() => avanzar(-1)}>
        <FaChevronLeft aria-hidden="true" />
      </button>

      <div className="hero-text hero-fade" aria-live="polite">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-2 text-[#93c90f]">{slide.titulo}</h2>
        <h3 className="text-xl md:text-3xl font-semibold mb-4 text-[#1e324f]">{slide.subtitulo}</h3>
        <p className="text-base md:text-lg font-semibold text-black">{slide.texto}</p>
      </div>

      <div className="hero-circles">
        {slide.imagenes.map((src, indice) => (
          <img key={indice} src={src} alt={`Servicio de limpieza ${indice + 1}`} />
        ))}
      </div>

      <button type="button" className="hero-arrow hero-arrow--next" aria-label="Siguiente" onClick={() => avanzar(1)}>
        <FaChevronRight aria-hidden="true" />
      </button>
    </section>
  )
}
