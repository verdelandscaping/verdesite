function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

function CTA() {
  return (
    <section className="cta">
      <div className="cta-container">
        <h2>Ready to Transform Your Garden?</h2>
        <p>Let&apos;s discuss your project and create an outdoor space that exceeds your expectations. Book a free consultation today.</p>
        <a href="#contact" className="btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
          Get Started
        </a>
      </div>
    </section>
  )
}

export default CTA
