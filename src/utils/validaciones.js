const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const esCorreoValido = (correo) => PATRON_CORREO.test(correo.trim())

export const esTelefonoValido = (telefono) => telefono.replace(/\D/g, '').length === 10

export const validarPago = ({ email, telefono }) => ({
  email: esCorreoValido(email) ? '' : 'El formato del correo no es válido. Verifícalo.',
  telefono: esTelefonoValido(telefono) ? '' : 'El teléfono debe tener 10 dígitos. Verifícalo.',
})
