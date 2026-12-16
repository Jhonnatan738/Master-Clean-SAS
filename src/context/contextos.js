import { createContext, useContext } from 'react'

export const CarritoContext = createContext(null)
export const ModalesContext = createContext(null)
export const AvisoContext = createContext(null)

export const MODALES = {
  carrito: 'cartModal',
  condiciones: 'modalCondiciones',
  pago: 'payModal',
  terminos: 'terminosModal',
}

const requerir = (valor, nombre) => {
  if (!valor) throw new Error(`${nombre} debe usarse dentro de su proveedor`)
  return valor
}

export function useCarrito() {
  return requerir(useContext(CarritoContext), 'useCarrito')
}

export function useModales() {
  return requerir(useContext(ModalesContext), 'useModales')
}

export function useAviso() {
  return requerir(useContext(AvisoContext), 'useAviso')
}
