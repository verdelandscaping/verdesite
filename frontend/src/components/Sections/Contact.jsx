import ContactForm from '../Forms/ContactForm'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-form-wrapper">
          <h2>Get in Touch</h2>
          <ContactForm />
        </div>
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contact-item-content">
              <h3>Phone</h3>
              <p><a href="tel:02071234567">020 7123 4567</a></p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contact-item-content">
              <h3>Email</h3>
              <p><a href="mailto:hello@verdelandscaping.co.uk">hello@verdelandscaping.co.uk</a></p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contact-item-content">
              <h3>Location</h3>
              <p>Serving London & Home Counties</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
