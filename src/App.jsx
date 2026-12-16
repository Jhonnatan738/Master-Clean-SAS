import AvisoProvider from './context/AvisoProvider'
import CarritoProvider from './context/CarritoProvider'
import ModalesProvider from './context/ModalesProvider'
import Header from './components/Header'
import Hero from './components/Hero'
import Planes from './components/Planes'
import Nosotros from './components/Nosotros'
import Experiencias from './components/Experiencias'
import Footer from './components/Footer'
import CarritoModal from './components/CarritoModal'
import CondicionesModal from './components/CondicionesModal'
import PagoModal from './components/PagoModal'
import TerminosModal from './components/TerminosModal'

export default function App() {
  return (
    <ModalesProvider>
      <AvisoProvider>
        <CarritoProvider>
          <Header />
          <main>
            <Hero />
            <Planes />
            <Nosotros />
            <Experiencias />
          </main>
          <Footer />
          <CarritoModal />
          <CondicionesModal />
          <PagoModal />
          <TerminosModal />
        </CarritoProvider>
      </AvisoProvider>
    </ModalesProvider>
  )
}
