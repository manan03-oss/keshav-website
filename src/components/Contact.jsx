function Contact() {
  return (
    <div className="contact-container">
      <h2 className="section-title">Visit Us</h2>
      <div className="contact-card">
        <div className="contact-info">
          <h3>Keshav Refreshment</h3>
          <p><strong>Address:</strong> GIDC Vithal Udyognagar,  Anand, Gujarat</p>
          <p><strong>Phone:</strong> +91 9737464748</p>
          <p><strong>Hours:</strong> 8:00 AM - 8:00 PM</p>
          <a 
            href="https://maps.app.goo.gl/DgAiUsNgTgi7Gof97" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="maps-button"
          >
            Get Directions
          </a>
        </div>
        <div className="contact-vibe">
          <p>✨ 100% Pure Veg & Swaminarayan Friendly</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;