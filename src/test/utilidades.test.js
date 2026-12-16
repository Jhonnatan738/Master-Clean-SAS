import { describe, expect, it } from 'vitest'
import { fechaMinimaCita, formatearPrecio } from '../utils/formato'
import { esCorreoValido, esTelefonoValido, validarPago } from '../utils/validaciones'

describe('formato', () => {
  it('formatea precios en pesos colombianos', () => {
    expect(formatearPrecio(90000)).toBe('$90.000')
    expect(formatearPrecio(240000)).toBe('$240.000')
  })

  it('calcula la fecha mínima de la cita como el día siguiente', () => {
    expect(fechaMinimaCita(new Date(2026, 11, 31))).toBe('2027-01-01')
    expect(fechaMinimaCita(new Date(2026, 1, 9))).toBe('2026-02-10')
  })
})

describe('validaciones', () => {
  it('valida el correo electrónico', () => {
    expect(esCorreoValido('ana@correo.com')).toBe(true)
    expect(esCorreoValido('ana@correo')).toBe(false)
    expect(esCorreoValido('anacorreo.com')).toBe(false)
  })

  it('exige un teléfono de 10 dígitos', () => {
    expect(esTelefonoValido('300 123 4567')).toBe(true)
    expect(esTelefonoValido('12345')).toBe(false)
  })

  it('retorna los mensajes de error del formulario de pago', () => {
    expect(validarPago({ email: 'mal', telefono: '1' })).toEqual({
      email: 'El formato del correo no es válido. Verifícalo.',
      telefono: 'El teléfono debe tener 10 dígitos. Verifícalo.',
    })
    expect(validarPago({ email: 'ana@correo.com', telefono: '3001234567' })).toEqual({ email: '', telefono: '' })
  })
})
