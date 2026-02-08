import { useState } from 'react'
import Navbar from '../components/Layout/Navbar'
import Footer from '../components/Layout/Footer'
import Hero from '../components/Sections/Hero'
import About from '../components/Sections/About'
import Services from '../components/Sections/Services'
import Portfolio from '../components/Sections/Portfolio'
import CTA from '../components/Sections/CTA'
import Contact from '../components/Sections/Contact'
import FAQ from '../components/Sections/FAQ'
import ServiceModal from '../components/UI/ServiceModal'

function HomePage() {
  const [serviceModalOpen, setServiceModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const handleOpenServiceModal = (serviceName) => {
    setSelectedService(serviceName)
    setServiceModalOpen(true)
  }

  const handleCloseServiceModal = () => {
    setServiceModalOpen(false)
  }

  return (
    <>
      <Navbar onOpenServiceModal={handleOpenServiceModal} />
      <main>
        <Hero />
        <About />
        <Services onOpenServiceModal={handleOpenServiceModal} />
        <Portfolio />
        <CTA />
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <ServiceModal
        isOpen={serviceModalOpen}
        serviceName={selectedService}
        onClose={handleCloseServiceModal}
      />
    </>
  )
}

export default HomePage
