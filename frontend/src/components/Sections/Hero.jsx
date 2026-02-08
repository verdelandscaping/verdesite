function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Transform Your Outdoor Space</h1>
        <p className="hero-subtitle">Contemporary garden design and maintenance services for modern living</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
            Request Consultation
          </a>
          <a href="#portfolio" className="btn-secondary" onClick={(e) => scrollToSection(e, '#portfolio')}>
            View Our Work
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
