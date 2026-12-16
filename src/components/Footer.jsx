import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import { MODALES, useModales } from '../context/contextos'
import { CONTACTO } from '../data/contacto'

const REDES = [
  { nombre: 'Facebook', url: 'https://www.facebook.com/share/1DAXRDRaqf/', Icono: FaFacebook },
  { nombre: 'Instagram', url: 'https://www.instagram.com/mmastercleansas/', Icono: FaInstagram },
  { nombre: 'X', url: 'https://x.com/AMastercle33336', Icono: FaXTwitter },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@mastercleansasmas', Icono: FaTiktok },
  { nombre: 'WhatsApp', url: 'https://wa.me/573143715414?text=Hola%20quiero%20m%C3%A1s%20informaci%C3%B3n', Icono: FaWhatsapp },
]

export default function Footer() {
  const { abrir } = useModales()

  return (
    <footer className="site-footer" id="contacto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 px-6">
        <div className="flex flex-col items-start">
          <span className="text-white font-bold text-xl mb-3">Master Clean S.A.S</span>
          <div className="flex gap-6">
            {REDES.map(({ nombre, url, Icono }) => (
              <a key={nombre} href={url} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={nombre}>
                <Icono aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <p className="text-white text-left">
          Contáctanos: <br />
          Correo electrónico: {CONTACTO.correo}
          <br />
          Teléfono: {CONTACTO.telefono}
          <br />
          Dirección: {CONTACTO.direccion}
        </p>
        <button type="button" className="footer-link" onClick={() => abrir(MODALES.terminos)}>
          Términos y condiciones
        </button>
      </div>
      <div className="text-center text-gray-300 text-sm mt-8">Copyright © Master Clean S.A.S {new Date().getFullYear()}</div>
    </footer>
  )
}
