import { useState } from 'react'
import Modal, { BotonCerrar } from './Modal'
import { MODALES, useAviso, useCarrito, useModales } from '../context/contextos'
import { fechaMinimaCita, formatearPrecio } from '../utils/formato'
import { validarPago } from '../utils/validaciones'

const VACIO = { nombres: '', apellidos: '', telefono: '', email: '', direccion: '', fecha: '', hora: '' }

function Campo({ id, etiqueta, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold mb-1">
        {etiqueta}
      </label>
      <input
        id={id}
        className={`field${error ? ' input-error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}Error` : undefined}
        required
        {...props}
      />
      {error !== undefined && (
        <p id={`${id}Error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function FormularioPago() {
  const { totalPendiente, confirmarCompra } = useCarrito()
  const { abrir, cerrar } = useModales()
  const { mostrar } = useAviso()
  const [datos, setDatos] = useState(VACIO)
  const [errores, setErrores] = useState({ email: '', telefono: '' })
  const [fechaMinima] = useState(() => fechaMinimaCita())

  const actualizar = (campo) => (evento) => {
    setDatos((actual) => ({ ...actual, [campo]: evento.target.value }))
    if (campo in errores) setErrores((actual) => ({ ...actual, [campo]: '' }))
  }

  const enviar = (evento) => {
    evento.preventDefault()
    const resultado = validarPago(datos)
    setErrores(resultado)
    if (resultado.email || resultado.telefono) return
    confirmarCompra()
    cerrar(MODALES.pago)
    cerrar(MODALES.carrito)
    mostrar('Redirigiendo a PSE…')
  }

  return (
    <form className="flex-1 p-6 md:p-8" onSubmit={enviar}>
      <h2 id="payTitle" className="text-2xl font-bold mb-1 text-[#4aad00] text-center">
        Agenda tu cita
      </h2>
      <p className="text-center font-semibold mb-4">Total a pagar: {formatearPrecio(totalPendiente)}</p>
      <div className="space-y-3">
        <Campo id="nombres" etiqueta="Nombres:" autoComplete="given-name" value={datos.nombres} onChange={actualizar('nombres')} />
        <Campo id="apellidos" etiqueta="Apellidos:" autoComplete="family-name" value={datos.apellidos} onChange={actualizar('apellidos')} />
        <Campo
          id="telefono"
          etiqueta="Teléfono:"
          type="tel"
          autoComplete="tel"
          value={datos.telefono}
          onChange={actualizar('telefono')}
          error={errores.telefono}
        />
        <Campo
          id="email"
          etiqueta="Email:"
          type="email"
          autoComplete="email"
          value={datos.email}
          onChange={actualizar('email')}
          error={errores.email}
        />
        <Campo id="direccion" etiqueta="Dirección:" autoComplete="street-address" value={datos.direccion} onChange={actualizar('direccion')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Campo id="fecha" etiqueta="Fecha de la cita:" type="date" min={fechaMinima} value={datos.fecha} onChange={actualizar('fecha')} />
          <Campo id="hora" etiqueta="Hora preferida:" type="time" value={datos.hora} onChange={actualizar('hora')} />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="acceptTerms" required className="w-5 h-5 accent-[#4aad00]" />
          <label htmlFor="acceptTerms" className="text-sm">
            Acepto los{' '}
            <button type="button" className="underline text-blue-700" onClick={() => abrir(MODALES.terminos)}>
              términos y condiciones
            </button>
          </label>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button type="button" className="btn btn-light flex-1" onClick={() => cerrar(MODALES.pago)}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary flex-1">
          Pagar
        </button>
      </div>
    </form>
  )
}

export default function PagoModal() {
  const { estaAbierto } = useModales()
  const abierto = estaAbierto(MODALES.pago)

  return (
    <Modal id={MODALES.pago} tituloId="payTitle" className="overlay--pay" panelClassName="pay-panel max-w-2xl flex flex-col md:flex-row">
      <BotonCerrar id={MODALES.pago} />
      <div className="flex flex-row md:flex-col justify-center items-center gap-4 px-6 pt-8 md:py-12 md:px-8">
        <img
          src="/pse.png"
          alt="Logo PSE"
          className="w-24 md:w-32 rounded shadow"
        />
        <p className="text-[#4aad00] font-bold text-center">Pago seguro PSE</p>
      </div>
      <FormularioPago key={String(abierto)} />
    </Modal>
  )
}
