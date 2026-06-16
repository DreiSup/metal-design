import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Servicios from '@/components/Servicios'
import Proceso from '@/components/Proceso'
import Proyectos from '@/components/Proyectos'
import Confianza from '@/components/Confianza'
import CtaFinal from '@/components/CtaFinal'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Proceso />
        <Proyectos />
        <Confianza />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
