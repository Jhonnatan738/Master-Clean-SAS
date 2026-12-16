import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { fechaMinimaCita } from '../utils/formato'

const iniciar = () => {
  const usuario = userEvent.setup()
  render(<App />)
  return usuario
}

const carrito = () => screen.getByRole('dialog', { name: /carrito/i })

describe('Master Clean', () => {
  it('muestra el carrusel, los planes y los testimonios', () => {
    iniciar()
    expect(screen.getByRole('heading', { name: 'Haz crecer tus sueños con espacios impecables' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Agregar .* al carrito$/ })).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'María González' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('cambia de slide con las flechas del carrusel', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByRole('heading', { name: 'Calidad Garantizada para tu espacio' })).toBeInTheDocument()
  })

  it('agrega planes al carrito y calcula el total', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Básico al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Gold al carrito' }))

    expect(screen.getByRole('status')).toHaveTextContent('Paquete Gold agregado al carrito')

    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))
    expect(within(carrito()).getAllByRole('checkbox')).toHaveLength(2)
    expect(within(carrito()).getByTestId('cart-total')).toHaveTextContent('$290.000')
  })

  it('pide seleccionar un producto antes de eliminar o comprar', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Plus+ al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))

    await usuario.click(within(carrito()).getByRole('button', { name: 'Comprar' }))
    expect(within(carrito()).getByRole('alert')).toHaveTextContent('Selecciona al menos un producto para comprar.')

    await usuario.click(within(carrito()).getByRole('button', { name: 'Eliminar' }))
    expect(within(carrito()).getByRole('alert')).toHaveTextContent('Selecciona al menos un producto para eliminar.')
  })

  it('elimina los productos seleccionados', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Básico al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Plus+ al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))

    await usuario.click(within(carrito()).getAllByRole('checkbox')[0])
    await usuario.click(within(carrito()).getByRole('button', { name: 'Eliminar' }))

    expect(within(carrito()).getAllByRole('checkbox')).toHaveLength(1)
    expect(within(carrito()).getByText('Paquete Plus+')).toBeInTheDocument()
    expect(within(carrito()).getByTestId('cart-total')).toHaveTextContent('$150.000')
  })

  it('valida el formulario de pago y completa la compra', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Básico al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Gold al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))
    await usuario.click(within(carrito()).getAllByRole('checkbox')[1])
    await usuario.click(within(carrito()).getByRole('button', { name: 'Comprar' }))

    const pago = screen.getByRole('dialog', { name: 'Agenda tu cita' })
    expect(within(pago).getByText('Total a pagar: $200.000')).toBeInTheDocument()
    expect(within(pago).getByLabelText('Fecha de la cita:')).toHaveAttribute('min', fechaMinimaCita())

    await usuario.type(within(pago).getByLabelText('Nombres:'), 'Ana')
    await usuario.type(within(pago).getByLabelText('Apellidos:'), 'Gómez')
    await usuario.type(within(pago).getByLabelText('Teléfono:'), '12345')
    await usuario.type(within(pago).getByLabelText('Email:'), 'ana@correo')
    await usuario.type(within(pago).getByLabelText('Dirección:'), 'Calle 1')
    await usuario.type(within(pago).getByLabelText('Fecha de la cita:'), fechaMinimaCita())
    await usuario.type(within(pago).getByLabelText('Hora preferida:'), '09:00')
    await usuario.click(within(pago).getByRole('checkbox'))
    await usuario.click(within(pago).getByRole('button', { name: 'Pagar' }))

    expect(within(pago).getByText('El teléfono debe tener 10 dígitos. Verifícalo.')).toBeInTheDocument()
    expect(within(pago).getByText('El formato del correo no es válido. Verifícalo.')).toBeInTheDocument()

    await usuario.clear(within(pago).getByLabelText('Teléfono:'))
    await usuario.type(within(pago).getByLabelText('Teléfono:'), '3001234567')
    await usuario.type(within(pago).getByLabelText('Email:'), '.com')
    await usuario.click(within(pago).getByRole('button', { name: 'Pagar' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Redirigiendo a PSE…')

    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))
    expect(within(carrito()).getAllByRole('checkbox')).toHaveLength(1)
    expect(within(carrito()).getByText('Paquete Básico')).toBeInTheDocument()
  })

  it('abre los términos sobre el formulario y cierra el último modal con Escape', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getByRole('button', { name: 'Agregar Paquete Básico al carrito' }))
    await usuario.click(screen.getByRole('button', { name: 'Abrir carrito' }))
    await usuario.click(within(carrito()).getAllByRole('checkbox')[0])
    await usuario.click(within(carrito()).getByRole('button', { name: 'Comprar' }))
    await usuario.click(screen.getByRole('button', { name: 'términos y condiciones' }))

    expect(screen.getByRole('dialog', { name: 'Términos y Condiciones' })).toBeInTheDocument()
    expect(document.body).toHaveClass('no-scroll')

    await usuario.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Términos y Condiciones' })).not.toBeInTheDocument()
    expect(screen.getByRole('dialog', { name: 'Agenda tu cita' })).toBeInTheDocument()

    await usuario.keyboard('{Escape}')
    await usuario.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('no-scroll')
  })

  it('abre las condiciones de un plan', async () => {
    const usuario = iniciar()
    await usuario.click(screen.getAllByRole('button', { name: 'Condiciones' })[0])
    const condiciones = screen.getByRole('dialog', { name: 'CONDICIONES PARA LA SOLICITUD DEL SERVICIO' })
    await usuario.click(within(condiciones).getByRole('button', { name: 'Aceptar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
