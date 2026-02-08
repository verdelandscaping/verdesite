function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

const SERVICES_DATA = [
  { name: 'Garden Design', icon: 'fa-pencil-ruler', description: "Bespoke landscape design that reflects your aesthetic and complements your property's architecture." },
  { name: 'Planting & Installation', icon: 'fa-seedling', description: 'Expert plant selection and installation for year-round interest and low maintenance beauty.' },
  { name: 'Hardscaping', icon: 'fa-hammer', description: 'Contemporary patios, pathways, and structures built with premium materials and precision.' },
  { name: 'Irrigation Systems', icon: 'fa-tint', description: 'Smart watering solutions that conserve water while keeping your landscape healthy and vibrant.' },
  { name: 'Garden Maintenance', icon: 'fa-leaf', description: 'Regular care programs to keep your outdoor space looking its best throughout the seasons.' },
  { name: 'Outdoor Lighting', icon: 'fa-lightbulb', description: 'Architectural lighting design that extends the usability and beauty of your garden after dark.' },
]

function Services({ onOpenServiceModal }) {
  return (
    <section className="services" id="services">
      <div className="section-header">
        <h2 className="section-title">Our Services</h2>
        <p className="section-description">Comprehensive landscaping solutions tailored to modern lifestyles</p>
      </div>
      <div className="services-grid">
        {SERVICES_DATA.map((service) => (
          <div key={service.name} className="service-card">
            <div className="service-icon">
              <i className={`fas ${service.icon}`}></i>
            </div>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <button
              type="button"
              className="service-link"
              onClick={(e) => {
                e.preventDefault()
                onOpenServiceModal(service.name)
              }}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <a href="#contact" className="btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
          Get Quote
        </a>
      </div>
    </section>
  )
}

export default Services
