function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-section">
          <h4>Verde<span style={{ color: 'var(--accent)' }}>.</span></h4>
          <p>Contemporary landscape design and maintenance services. Creating beautiful, sustainable outdoor spaces for modern living.</p>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul className="footer-links">
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')}>Garden Design</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')}>Planting</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')}>Hardscaping</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')}>Maintenance</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul className="footer-links">
            <li><a href="#about" onClick={(e) => scrollToSection(e, '#about')}>About Us</a></li>
            <li><a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')}>Portfolio</a></li>
            <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>Contact</a></li>
            <li><a href="#faq" onClick={(e) => scrollToSection(e, '#faq')}>FAQ</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul className="footer-links">
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Pinterest</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Verde Landscaping. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
