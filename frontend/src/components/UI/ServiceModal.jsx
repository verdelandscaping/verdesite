import { useEffect } from 'react'

function ServiceModal({ isOpen, serviceName, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  if (!isOpen) return null

  return (
    <div className="service-modal active" onClick={handleBackdropClick}>
      <div className="service-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="service-modal-close" onClick={onClose} aria-label="Close modal">
          <i className="fas fa-times"></i>
        </button>
        <div className="service-modal-icon">
          <i className="fas fa-info-circle"></i>
        </div>
        <h3>{serviceName}</h3>
        <p>This will link to a specified service page on your real website. Click the button below if you like this design (as this is a showcase website).</p>
        <button className="service-modal-button" onClick={onClose}>Got it, thanks!</button>
      </div>
    </div>
  )
}

export default ServiceModal
