import '../styles/Contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's collaborate and build something amazing</p>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:shyam@example.com">shyam@example.com</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🔗</span>
              <div>
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">linkedin.com/in/shyam</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">💻</span>
              <div>
                <h4>GitHub</h4>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">github.com/shyam</a>
              </div>
            </div>
          </div>

          <form className="contact-form">
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Your Name" 
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Your Email" 
                required 
              />
            </div>
            <div className="form-group">
              <textarea 
                placeholder="Your Message" 
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
