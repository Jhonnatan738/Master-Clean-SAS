export const PLANES = [
  {
    id: 'basico',
    nombre: 'Paquete Básico',
    precio: 90000,
    titulo: 'PAQUETE BÁSICO POR SOLO $90.000 PESOS',
    descripcion: 'Limpieza general de áreas comunes, pisos, baños y cocina (4 horas de servicio)',
    tituloServicios: 'Servicios de limpieza:',
    servicios: [
      'Barrido y trapeado de pisos.',
      'Limpieza de cocina.',
      'Limpieza de baños.',
      'Limpieza de polvo en superficies de fácil acceso.',
      'Recolección y depósito de basura.',
      'Aromatización de tu hogar con fragancias suaves y duraderas.',
    ],
    areaMaxima: 60,
  },
  {
    id: 'plus',
    nombre: 'Paquete Plus+',
    precio: 150000,
    titulo: 'PAQUETE PLUS+ POR SOLO $150.000 PESOS',
    descripcion: 'Incluye los servicios del paquete básico más limpieza profunda.',
    tituloServicios: 'Servicios:',
    servicios: [
      'Todo el paquete básico.',
      'Cambio de sábanas y fundas en áreas de descanso.',
      'Limpieza de puertas y marcos.',
      'Limpieza de ventanas y espejos.',
      'Limpieza de electrodomésticos (nevera, microondas).',
      'Aromatización adicional en áreas específicas para mayor duración de la fragancia en tu hogar.',
    ],
    areaMaxima: 90,
  },
  {
    id: 'gold',
    nombre: 'Paquete Gold',
    precio: 200000,
    titulo: 'PAQUETE GOLD POR SOLO $200.000',
    descripcion: 'Limpieza completa, detallada y profunda. Incluye todos los servicios del paquete plus+',
    tituloServicios: 'Servicios:',
    servicios: [
      'Todo el paquete plus+.',
      'Limpieza de tapetes y cortinas.',
      'Limpieza de esquinas y guarda escobas.',
      'Limpieza y desinfección de áreas sensibles.',
      'Aromatización en todo tu hogar con fragancias premium.',
    ],
    areaMaxima: 130,
  },
]

export const PLANES_POR_ID = Object.fromEntries(PLANES.map((plan) => [plan.id, plan]))
