function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2>Design-Led Landscaping</h2>
          <p className="about-text">
            We believe exceptional outdoor spaces are born from thoughtful design, quality materials, and expert craftsmanship. Our minimalist approach focuses on clean lines, purposeful planting, and sustainable practices.
          </p>
          <p className="about-text">
            Every project begins with understanding your lifestyle and vision. We create outdoor environments that are both beautiful and functional—spaces that enhance your daily life while respecting the natural landscape.
          </p>
          <a href="#contact" className="btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
            Start Your Project
          </a>
        </div>
        <div className="about-image-placeholder">
          <span>Image Placeholder</span>
        </div>
      </div>
    </section>
  )
}

export default About
