export const formatearPrecio = (valor) => '$' + valor.toLocaleString('es-CO')

export const fechaMinimaCita = (hoy = new Date()) => {
  const manana = new Date(hoy)
  manana.setDate(manana.getDate() + 1)
  return [
    manana.getFullYear(),
    String(manana.getMonth() + 1).padStart(2, '0'),
    String(manana.getDate()).padStart(2, '0'),
  ].join('-')
}
