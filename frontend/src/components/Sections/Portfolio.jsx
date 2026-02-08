function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

const PORTFOLIO_ITEMS = [
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', alt: 'Urban rooftop garden', title: 'Urban Rooftop Garden', desc: 'Contemporary outdoor living space with native planting' },
  { img: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80', alt: 'Minimalist courtyard', title: 'Minimalist Courtyard', desc: 'Clean lines and architectural planting scheme', fallbackImg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80' },
  { img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', alt: 'Modern suburban garden', title: 'Modern Suburban Garden', desc: 'Family-friendly design with entertainment zones' },
  { img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', alt: 'Contemporary patio', title: 'Contemporary Patio', desc: 'Natural stone hardscaping with integrated lighting' },
]

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <div className="section-header">
          <h2 className="section-title">Recent Projects</h2>
          <p className="section-description">Explore our portfolio of contemporary garden transformations</p>
        </div>
        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.title} className="portfolio-item">
              <img
                src={item.img}
                alt={item.alt}
                onError={(e) => { if (item.fallbackImg) e.target.src = item.fallbackImg }}
              />
              <div className="portfolio-overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="portfolio-cta">
          <a href="#contact" className="btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
