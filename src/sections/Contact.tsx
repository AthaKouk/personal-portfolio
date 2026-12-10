import AvailabilityBadge from '../components/AvailabilityBadge'

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's work <br /> <span>together.</span></h2>
          <p>Have a project in mind, an opportunity, or just want to connect? I'd love to hear from you.</p>
        </div>
        <div className="contact-content">
          <a href="mailto:athakouk@gmail.com" className="contact-email">
            <span>athakouk@gmail.com</span>
            <span className="contact-arrow">↗</span>
          </a>
          <div className="contact-divider"></div>
          <div className="contact-bottom">
            <div className="contact-socials">
              <a href="https://github.com/Athakouk" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/athakouk/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
            <AvailabilityBadge>
              Currently available
            </AvailabilityBadge>
          </div>
        </div>
      </div>
    </section>
  )
}