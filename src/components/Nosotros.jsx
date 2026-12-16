const BLOQUES = [
  {
    titulo: 'Misión',
    texto:
      'Proporcionar servicios de aseo y limpieza de alta calidad, respetables y confiables enfocados en construir hogares más seguros y agradables para nuestros clientes. Nuestro compromiso es ofrecer servicios eficientes de manera personalizada garantizando la satisfacción y tranquilidad en cada uno de los hogares a los que brindamos nuestros servicios.',
  },
  {
    titulo: 'Visión',
    texto:
      'Ser la opción número uno en los hogares en servicios de aseo y limpieza, destacándose por nuestra puntualidad y compromiso. Inspirándonos en mejorar la calidad de vida de nuestros clientes a través de un trabajo respetuoso, responsable y profesional, consolidándonos como la marca líder en servicios de aseo y limpieza promoviendo hogares más seguros.',
  },
  {
    titulo: 'Nuestra esencia',
    texto:
      'En Master Clean armonizamos tu hogar en un espacio seguro, sano y acogedor para tu familia, ofreciendo servicios con altos estándares de calidad y eficiencia con personal altamente calificado en técnicas innovadoras y seguras para la limpieza de tu hogar. Nuestro compromiso es garantizar la satisfacción de cada uno de nuestros clientes a través de resultados impecables que cumplan totalmente tus necesidades brindando una atención personalizada garantizando satisfacción y tranquilidad en tu hogar.',
  },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-16 bg-white max-w-7xl mx-auto px-6 md:px-16">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#4aad00]">Nosotros</h2>
      <div className="space-y-8 text-gray-700">
        {BLOQUES.map((bloque) => (
          <div key={bloque.titulo}>
            <h3 className="text-2xl font-semibold mb-2 text-[#4aad00]">{bloque.titulo}</h3>
            <p>{bloque.texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
