import Modal, { BotonCerrar } from './Modal'
import { MODALES, useModales } from '../context/contextos'

const CONDICIONES = [
  'Alistar los elementos de aseo con los que se prestará el servicio de limpieza',
  'El profesional llegará en el rango de horario seleccionado, si por algún motivo la persona no se encuentra en el domicilio el servicio se reprograma y tendrá un recargo adicional de $7.000 pesos.',
  'Si por alguna situación no puedes atender al personal de limpieza, notificar dos horas antes de la hora programada para el servicio',
  'El servicio de limpieza se prestará solo en el lugar o domicilio que indicó',
  'Antes de despedir al personal de limpieza verificar si estás conforme con el trabajo realizado',
  'Solo se realizarán las actividades mencionadas en el paquete de servicio y limpieza que se contrató',
]

export default function CondicionesModal() {
  const { cerrar } = useModales()

  return (
    <Modal id={MODALES.condiciones} tituloId="condicionesTitle" panelClassName="max-w-2xl p-6">
      <BotonCerrar id={MODALES.condiciones} />
      <h2 id="condicionesTitle" className="text-lg font-bold mb-4 pr-8 text-[#4aad00]">
        CONDICIONES PARA LA SOLICITUD DEL SERVICIO
      </h2>
      <ul className="doc-list text-gray-700">
        <li>
          Programar 1 día antes a través de nuestra página web{' '}
          <a className="underline text-blue-700" href="http://www.masterclean.com/">
            www.masterclean.com
          </a>
        </li>
        {CONDICIONES.map((condicion) => (
          <li key={condicion}>{condicion}</li>
        ))}
      </ul>
      <div className="mt-5 mb-2 text-gray-900">
        <strong>¿Qué ofrece nuestro servicio y qué lo hace atractivo?</strong>
        <br />
        SERVICIO:
        <br />
        Nuestro servicio cuenta con técnicas de limpieza eficientes y ofrecemos servicios con precios asequibles para
        la limpieza del hogar, algo que nos destaca es que no manejamos las horas establecidas para los servicios que
        brindamos.
      </div>
      <div className="mb-3 text-gray-900">
        <strong>¿Dónde vende su producto y cómo lo distribuye?</strong>
        <br />
        Nuestro servicio se promociona a través de las plataformas digitales y en nuestra página web en donde podrán
        encontrar información de los servicios que brindamos y programarlos 1 día hábil de anticipación
        <br />
        <strong>Ubicación:</strong> Bogotá
      </div>
      <div className="flex justify-end">
        <button type="button" className="btn btn-primary px-10" onClick={() => cerrar(MODALES.condiciones)}>
          Aceptar
        </button>
      </div>
    </Modal>
  )
}
