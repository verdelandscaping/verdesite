import { useState, useEffect } from 'react'

function ContactForm() {
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  useEffect(() => {
    if (showSuccessModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [showSuccessModal])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setShowSuccessModal(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate successful submission
    setShowSuccessModal(true)
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) setShowSuccessModal(false)
  }

  return (
    <>
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input type="tel" id="phone" name="phone" />
      </div>
      <div className="form-group">
        <label htmlFor="message">Tell us about your project</label>
        <textarea id="message" name="message" required></textarea>
      </div>
      <button type="submit" className="form-submit">Send Message</button>
    </form>

    {showSuccessModal && (
      <div className="service-modal active" onClick={handleBackdropClick}>
        <div className="service-modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="service-modal-close" onClick={() => setShowSuccessModal(false)} aria-label="Close modal">
            <i className="fas fa-times"></i>
          </button>
          <div className="service-modal-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h3>Message Sent!</h3>
          <p>Thanks for getting in touch. We&apos;ll get back to you as soon as we can.</p>
          <button className="service-modal-button" onClick={() => setShowSuccessModal(false)}>OK</button>
        </div>
      </div>
    )}
    </>
  )
}

export default ContactForm
