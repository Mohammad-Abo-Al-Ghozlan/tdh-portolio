import '../styles/Contact.css';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! I'll get back to you soon at ${formData.email}`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              <strong>Email:</strong> <a href="mailto:abo.al.ghozlan.mohammad@gmail.com">abo.al.ghozlan.mohammad@gmail.com</a>
            </p>
            <p>
              <strong>GitHub:</strong> <a href="https://github.com/Mohammad-Abo-Al-Ghozlan" target="_blank" rel="noopener noreferrer">github.com/Mohammad-Abo-Al-Ghozlan</a>
            </p>
            <p>
              <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/mohammad-abo-al-ghozlan" target="_blank" rel="noopener noreferrer">linkedin.com/in/mohammad-abo-al-ghozlan</a>
            </p >
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john.doe@gmail.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message here..."
                rows="5"
              ></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
