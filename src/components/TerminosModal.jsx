import Modal from './Modal'
import { MODALES, useModales } from '../context/contextos'
import { CONTACTO } from '../data/contacto'

const SECCIONES_TERMINOS = [
  {
    titulo: '1. Identificación del Responsable',
    parrafos: [
      `La empresa MasterClean – Servicios de Aseo con domicilio en Bogota, Dirección: ${CONTACTO.direccion}, identificada con NIT: 900227389. MATRÍCULA ACTIVA, es responsable del tratamiento de los datos personales que usted suministre, en calidad de titular de esos datos.`,
    ],
  },
  {
    titulo: '2. Finalidades del Tratamiento',
    parrafos: ['Los datos personales que recolectamos serán utilizados para las siguientes finalidades:'],
    lista: [
      'Contratar y prestar los servicios de limpieza, aseo, mantenimiento de instalaciones y/o áreas comunes que usted haya requerido.',
      'Facturación, cobranza y cumplimiento de obligaciones legales, contables y tributarias.',
      'Gestión de clientes, seguimiento de solicitudes, cotizaciones, atención al cliente y servicio postventa.',
      'Envío de información comercial relacionada con nuestros servicios, novedades y promociones (cuando usted haya dado su consentimiento, de conformidad con la ley).',
      'Verificación, análisis y control interno de riesgos, calidad del servicio y seguridad operativa.',
      'Soporte de auditoría, seguridad y cumplimiento normativo.',
    ],
  },
  {
    titulo: '3. Categorías de Datos que Recolectamos',
    parrafos: ['Dependiendo del servicio contratado, podemos recoger:'],
    lista: [
      'Datos de identificación: nombre, apellidos, número de identificación, empresa (si aplica).',
      'Datos de contacto: dirección, correo electrónico, teléfono.',
      'Datos de facturación: NIT/RUC, razón social, dirección, forma de pago.',
      'Datos del servicio: dirección del lugar de prestación, tipo de servicio, frecuencia, personal asignado, visitas.',
      'Datos de terceros: nombre, contacto.',
      'Datos de seguridad y control: registro de acceso, horarios, incidencias relacionadas con el servicio.',
    ],
  },
  {
    titulo: '4. Base Legal del Tratamiento',
    parrafos: ['Tratamos sus datos personales con fundamento en:'],
    lista: [
      'El consentimiento que usted nos otorgue para ciertas finalidades.',
      'La ejecución del contrato de prestación de servicios entre usted y MasterClean.',
      'El cumplimiento de obligaciones legales, tributarias, contables y de seguridad.',
      'Los intereses legítimos de MasterClean y de clientes para asegurar la adecuada prestación del servicio, seguimiento de calidad y gestión operativa.',
    ],
  },
  {
    titulo: '5. Derechos de los Titulares',
    parrafos: ['Como titular de los datos personales, usted tiene los siguientes derechos:'],
    lista: [
      'Derecho a conocer qué datos personales sobre usted están siendo tratados por MasterClean.',
      'Derecho a solicitar la actualización, rectificación o supresión de sus datos personales.',
      'Derecho a solicitar la revocación del consentimiento cuando éste haya sido otorgado para finalidades específicas.',
      'Derecho a solicitar la portabilidad de sus datos, en los casos que la normativa lo permita.',
      'Derecho a presentar quejas ante la autoridad de protección de datos competente si considera que sus datos no están siendo tratados conforme a la ley.',
    ],
    cierre: (
      <p>
        Para ejercer estos derechos, puede escribir a: <strong>privacidad@masterclean.com</strong> o llamar al teléfono:
        (+57) {CONTACTO.telefono}.
      </p>
    ),
  },
  {
    titulo: '6. Medidas de Seguridad',
    parrafos: [
      'MasterClean adopta medidas técnicas, administrativas y organizativas apropiadas para proteger los datos personales frente a pérdida, acceso no autorizado, divulgación, alteración o destrucción.',
    ],
  },
  {
    titulo: '7. Conservación de Datos',
    parrafos: [
      'Los datos personales serán conservados por el tiempo necesario para cumplir con la finalidad para la cual se recolectaron.',
    ],
  },
  {
    titulo: '8. Transferencia o Compartición de Datos',
    parrafos: [
      'MasterClean no compartirá sus datos personales con terceros para finalidades diferentes a las descritas en esta Política, salvo autorización expresa u obligación legal.',
    ],
  },
  {
    titulo: '9. Modificaciones a la Política',
    parrafos: ['MasterClean se reserva el derecho de modificar esta Política en cualquier momento.'],
  },
]

export default function TerminosModal() {
  const { cerrar } = useModales()

  return (
    <Modal id={MODALES.terminos} tituloId="terminosTitle" className="overlay--terms" panelClassName="panel-scroll max-w-3xl">
      <h2 id="terminosTitle" className="panel-title">
        Términos y Condiciones
      </h2>
      <div className="panel-body terms">
        {SECCIONES_TERMINOS.map((seccion) => (
          <section key={seccion.titulo}>
            <h3>{seccion.titulo}</h3>
            {seccion.parrafos.map((parrafo) => (
              <p key={parrafo}>{parrafo}</p>
            ))}
            {seccion.lista && (
              <ul>
                {seccion.lista.map((elemento) => (
                  <li key={elemento}>{elemento}</li>
                ))}
              </ul>
            )}
            {seccion.cierre}
          </section>
        ))}
        <section>
          <h3>10. Contacto</h3>
          <p>
            Correo electrónico: <strong>{CONTACTO.correo}</strong>
            <br />
            Teléfono: {CONTACTO.telefono}
            <br />
            Dirección: {CONTACTO.direccion}
          </p>
        </section>
      </div>
      <button type="button" className="btn btn-primary mx-auto my-4" onClick={() => cerrar(MODALES.terminos)}>
        Cerrar
      </button>
    </Modal>
  )
}
