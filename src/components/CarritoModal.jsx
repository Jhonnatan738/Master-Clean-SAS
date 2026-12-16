import { useState } from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import Modal from './Modal'
import { MODALES, useCarrito, useModales } from '../context/contextos'
import { PLANES_POR_ID } from '../data/planes'
import { formatearPrecio } from '../utils/formato'

function ContenidoCarrito() {
  const { items, total, eliminar, prepararCompra } = useCarrito()
  const { abrir, cerrar } = useModales()
  const [seleccion, setSeleccion] = useState(() => new Set())
  const [mensaje, setMensaje] = useState('')

  const alternar = (indice) => {
    setSeleccion((actual) => {
      const nueva = new Set(actual)
      if (nueva.has(indice)) nueva.delete(indice)
      else nueva.add(indice)
      return nueva
    })
  }

  const eliminarSeleccion = () => {
    if (!seleccion.size) {
      setMensaje('Selecciona al menos un producto para eliminar.')
      return
    }
    eliminar([...seleccion])
  }

  const comprarSeleccion = () => {
    if (!seleccion.size) {
      setMensaje('Selecciona al menos un producto para comprar.')
      return
    }
    prepararCompra([...seleccion])
    abrir(MODALES.pago)
  }

  return (
    <>
      <h2 id="cartTitle" className="font-bold text-lg mb-4 text-[#4aad00] flex items-center">
        <FaCartShopping className="mr-2" aria-hidden="true" /> Carrito
      </h2>
      <ul className="mb-4">
        {!items.length && <li className="cart-empty">El carrito está vacío.</li>}
        {items.map((id, indice) => {
          const plan = PLANES_POR_ID[id]
          return (
            <li key={`${id}-${indice}`} className="cart-item">
              <label className="cart-label">
                <input
                  type="checkbox"
                  name="selectedCart"
                  checked={seleccion.has(indice)}
                  onChange={() => alternar(indice)}
                />
                <span>
                  <strong>{plan.nombre}</strong>
                  <small>{plan.descripcion}</small>
                  <b className="price">{formatearPrecio(plan.precio)}</b>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <p className="field-error mb-2" role="alert">
        {mensaje}
      </p>
      <div className="flex justify-between items-center font-bold mb-4">
        <span>Total:</span>
        <span className="text-[#4aad00] text-lg" data-testid="cart-total">
          {formatearPrecio(total)}
        </span>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="button" className="btn btn-danger flex-1" onClick={eliminarSeleccion}>
          Eliminar
        </button>
        <button type="button" className="btn btn-primary flex-1" onClick={comprarSeleccion}>
          Comprar
        </button>
        <button type="button" className="btn btn-light flex-1" onClick={() => cerrar(MODALES.carrito)}>
          Cerrar
        </button>
      </div>
    </>
  )
}

export default function CarritoModal() {
  const { version } = useCarrito()
  const { estaAbierto } = useModales()
  const abierto = estaAbierto(MODALES.carrito)

  return (
    <Modal id={MODALES.carrito} tituloId="cartTitle" className="overlay--cart" panelClassName="max-w-sm p-5 md:p-6">
      <ContenidoCarrito key={`${abierto}-${version}`} />
    </Modal>
  )
}
