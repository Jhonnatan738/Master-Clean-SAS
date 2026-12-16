import { MODALES, useAviso, useCarrito, useModales } from '../context/contextos'
import { PLANES } from '../data/planes'
import { CONTACTO } from '../data/contacto'

function TarjetaPlan({ plan }) {
  const { agregar } = useCarrito()
  const { abrir } = useModales()
  const { mostrar } = useAviso()

  const agregarAlCarrito = () => {
    agregar(plan.id)
    mostrar(`${plan.nombre} agregado al carrito`)
  }

  return (
    <article className="plan-card">
      <h3 className="text-xl font-semibold text-center mb-2">{plan.titulo}</h3>
      <p className="text-center mb-4">{plan.descripcion}</p>
      <h4 className="text-lg font-semibold text-center mb-2">{plan.tituloServicios}</h4>
      <ul className="list-disc ml-6 space-y-1 text-black">
        {plan.servicios.map((servicio) => (
          <li key={servicio}>{servicio}</li>
        ))}
      </ul>
      <div className="plan-actions">
        <button type="button" className="btn btn-primary" onClick={() => abrir(MODALES.condiciones)}>
          Condiciones
        </button>
        <button
          type="button"
          className="btn btn-light"
          onClick={agregarAlCarrito}
          aria-label={`Agregar ${plan.nombre} al carrito`}
        >
          Agregar al carrito
        </button>
      </div>
      <p className="plan-note">
        Agenda nuestro servicio a través de la página web{' '}
        <a href={CONTACTO.sitio} className="underline text-blue-700">
          www.masterclean.com.co
        </a>
        . Este plan aplica para hogares de hasta {plan.areaMaxima} m².
      </p>
    </article>
  )
}

export default function Planes() {
  return (
    <section id="planes" className="py-16 bg-[#1e324f]">
      <h2 className="text-3xl font-bold text-center mb-10 text-white px-4">Planes de Servicio</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {PLANES.map((plan) => (
          <TarjetaPlan key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  )
}
