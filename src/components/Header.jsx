import { useEffect, useRef, useState } from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { MODALES, useCarrito, useModales } from '../context/contextos'
import { SECCIONES } from '../data/contacto'
import useSeccionActiva from '../hooks/useSeccionActiva'

function Contador({ cantidad, pulso, enLinea = false }) {
  return (
    <span key={pulso} className={`badge${enLinea ? ' badge--inline' : ''}${pulso ? ' bump' : ''}`}>
      {cantidad}
    </span>
  )
}

export default function Header() {
  const { items, agregados } = useCarrito()
  const { abrir } = useModales()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [conScroll, setConScroll] = useState(false)
  const activa = useSeccionActiva(SECCIONES.map((seccion) => seccion.id))
  const header = useRef(null)

  useEffect(() => {
    const alDesplazar = () => setConScroll(window.scrollY > 10)
    const alHacerClic = (evento) => {
      if (header.current && !header.current.contains(evento.target)) setMenuAbierto(false)
    }
    const alRedimensionar = () => {
      if (window.innerWidth >= 768) setMenuAbierto(false)
    }
    alDesplazar()
    window.addEventListener('scroll', alDesplazar, { passive: true })
    window.addEventListener('resize', alRedimensionar)
    document.addEventListener('click', alHacerClic)
    return () => {
      window.removeEventListener('scroll', alDesplazar)
      window.removeEventListener('resize', alRedimensionar)
      document.removeEventListener('click', alHacerClic)
    }
  }, [])

  const abrirCarrito = () => {
    setMenuAbierto(false)
    abrir(MODALES.carrito)
  }

  return (
    <header
      ref={header}
      className={`site-header fixed top-0 left-0 w-full z-50 bg-white shadow-lg md:top-6 md:left-1/2 md:-translate-x-1/2 md:w-[95vw] md:max-w-7xl md:rounded-full ${conScroll ? 'is-scrolled' : ''}`}
    >
      <div className="flex justify-between items-center py-3 md:py-4 px-4 md:px-6">
        <a href="#hero" className="flex items-center gap-3 md:gap-4">
          <img src="/logo.svg" className="h-10 md:h-12 w-auto object-contain" alt="Logo Master Clean" />
          <span className="text-base sm:text-xl md:text-2xl font-bold text-[#4aad00] uppercase">Master Clean S.A.S</span>
        </a>

        <nav className="hidden md:flex gap-6 items-center" aria-label="Principal">
          {SECCIONES.map((seccion) => (
            <a
              key={seccion.id}
              href={`#${seccion.id}`}
              className={`nav-link${activa === seccion.id ? ' is-active' : ''}`}
              aria-current={activa === seccion.id ? 'location' : undefined}
            >
              {seccion.etiqueta}
            </a>
          ))}
          <button type="button" className="cart-btn" aria-label="Abrir carrito" onClick={abrirCarrito}>
            <FaCartShopping className="text-2xl text-[#4aad00]" aria-hidden="true" />
            <Contador cantidad={items.length} pulso={agregados} />
          </button>
        </nav>

        <button
          type="button"
          className={`burger md:hidden ${menuAbierto ? 'is-open' : ''}`}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          aria-controls="mobileMenu"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div id="mobileMenu" className={`mobile-menu md:hidden ${menuAbierto ? 'is-open' : ''}`} inert={!menuAbierto}>
        <div>
          {SECCIONES.map((seccion) => (
            <a key={seccion.id} href={`#${seccion.id}`} className="mobile-link" onClick={() => setMenuAbierto(false)}>
              {seccion.etiqueta}
            </a>
          ))}
          <button type="button" className="mobile-link" onClick={abrirCarrito}>
            <FaCartShopping className="mr-2" aria-hidden="true" />
            Carrito
            <Contador cantidad={items.length} pulso={agregados} enLinea />
          </button>
        </div>
      </div>
    </header>
  )
}
