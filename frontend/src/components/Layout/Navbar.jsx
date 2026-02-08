import { useState, useEffect, useRef } from 'react'

const SERVICES = [
  'Garden Design',
  'Planting & Installation',
  'Hardscaping',
  'Irrigation Systems',
  'Garden Maintenance',
  'Outdoor Lighting',
]

function scrollToSection(e, sectionId) {
  e.preventDefault()
  const target = document.querySelector(sectionId)
  if (target) {
    const headerHeight = 80
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

function Navbar({ onOpenServiceModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false)
  const headerRef = useRef(null)

  const handleServiceClick = (e, serviceName) => {
    e.preventDefault()
    onOpenServiceModal(serviceName)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target) && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [mobileMenuOpen])

  return (
    <header ref={headerRef}>
      <div className="header-container">
        <a href="#" className="logo" onClick={(e) => scrollToSection(e, '#about')}>
          Verde<span>.</span>
        </a>
        <nav className="nav-menu">
          <a href="#about" onClick={(e) => scrollToSection(e, '#about')}>About</a>
          <div className="nav-item-dropdown">
            <a href="#services" onClick={(e) => scrollToSection(e, '#services')}>Services</a>
            <div className="dropdown-menu">
              <a href="#services" className="all-services" onClick={(e) => scrollToSection(e, '#services')}>All Services</a>
              {SERVICES.map((service) => (
                <a key={service} href="#" onClick={(e) => handleServiceClick(e, service)}>
                  {service}
                </a>
              ))}
            </div>
          </div>
          <a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')}>Portfolio</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>Contact</a>
          <a href="#faq" onClick={(e) => scrollToSection(e, '#faq')}>FAQ</a>
        </nav>
        <a href="#contact" className="header-cta" onClick={(e) => scrollToSection(e, '#contact')}>
          Get a Quote
        </a>
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className="fas fa-bars"></i>
        </button>
        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#about" onClick={(e) => { scrollToSection(e, '#about'); setMobileMenuOpen(false); }}>About</a>
          <div
            className={`mobile-dropdown-toggle ${mobileDropdownOpen ? 'active' : ''}`}
            onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
          >
            Services
          </div>
          <div className={`mobile-dropdown-menu ${mobileDropdownOpen ? 'active' : ''}`}>
            <a href="#services" className="all-services" onClick={(e) => { scrollToSection(e, '#services'); setMobileMenuOpen(false); }}>All Services</a>
            {SERVICES.map((service) => (
              <a key={service} href="#" onClick={(e) => handleServiceClick(e, service)}>
                {service}
              </a>
            ))}
          </div>
          <a href="#portfolio" onClick={(e) => { scrollToSection(e, '#portfolio'); setMobileMenuOpen(false); }}>Portfolio</a>
          <a href="#contact" onClick={(e) => { scrollToSection(e, '#contact'); setMobileMenuOpen(false); }}>Contact</a>
          <a href="#faq" onClick={(e) => { scrollToSection(e, '#faq'); setMobileMenuOpen(false); }}>FAQ</a>
          <a href="#contact" className="mobile-cta" onClick={(e) => { scrollToSection(e, '#contact'); setMobileMenuOpen(false); }}>
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
