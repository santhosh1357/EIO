import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiHome, 
  FiBriefcase, 
  FiSettings, 
  FiUser, 
  FiMenu, 
  FiX, 
  FiCalendar, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiSun,
  FiMoon 
} from 'react-icons/fi';
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import logoImage from '../src/eio.jpg'; // Adjust path to your logo

const ContactPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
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
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className={`home-page ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button 
          className="sidebar-toggle" 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
        
        <div className="sidebar-content">
          <div className="company-info">
            <h3>About EIO</h3>
            <p>EIO is a leading digital solutions provider specializing in web development, mobile applications, and digital transformation services.</p>
          </div>
          
          <div className="sidebar-menu">
            <Link to="/" className="sidebar-item">
              <FiHome className="sidebar-icon" />
              <span>Home</span>
            </Link>
            <Link to="/services" className="sidebar-item">
              <FiSettings className="sidebar-icon" />
              <span>Services</span>
            </Link>
            <Link to="/portfolio" className="sidebar-item">
              <FiBriefcase className="sidebar-icon" />
              <span>Portfolio</span>
            </Link>
            <Link to="/contact" className="sidebar-item">
              <FiUser className="sidebar-icon" />
              <span>Contact</span>
            </Link>
          </div>
          
          <div className="sidebar-footer">
            <div className="current-time">
              <FiCalendar className="time-icon" />
              <span>{new Date().toLocaleDateString()}</span>
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-container">
            <div className="navbar-brand">
  <Link to="/" className="brand-logo-container">
    <img 
      src={logoImage} // Replace with your actual logo import
      alt="EIO Logo" 
      className="brand-logo"
    />
    <span>EIO</span>
  </Link>
</div>
            
            <div className="navbar-links">
              <Link to="/">Home</Link>
              <Link to="/services">Services</Link>
              <Link to="/portfolio">Portfolio</Link>
              {/* <Link to="/reviews">Reviews</Link> */}
              <Link to="/contact">Contact</Link>
            </div>
            
            <div className="navbar-right">
              <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Contact Section */}
        <section className="contact-section" style={{ background: 'linear-gradient(135deg, #2a1a3d, #4b2e83)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-label">Get in Touch</span>
              <h2>Contact Us</h2>
              <p className="section-description">We're always available to answer your questions and guide you through our services.</p>
            </div>

            <div className="contact-container">
              {/* Contact Form */}
              <div className="contact-form">
                <h3>SEND US MAIL</h3>
                <h4>FEEL FREE TO ASK US ANYTHING</h4>
                <p className="form-description">
                  Feel free to reach out to us anytime for inquiries, support, or service details — we're always ready to assist you.
                </p>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Your message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn primary">SEND MAIL</button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <div className="info-section">
                  <h3>GIVE A CALL TO EIO DIGITAL</h3>
                  <div className="info-item">
                    <FiPhone className="info-icon" />
                    <div>
                      <p className="info-label">We are Available 24x7</p>
                      <p className="info-value">9840624407</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <FiPhone className="info-icon" />
                    <div>
                      <p className="info-label">CALL US ANYTIME</p>
                      <p className="info-value">9840624407</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <FiMapPin className="info-icon" />
                    <div>
                      <p className="info-label">VISIT OUR LOCATION</p>
                      <p className="info-value">1A/1-G8 Wavco Centre, Madurai Road, Trunelveli-627001</p>
                    </div>
                  </div>
                </div>

                <div className="info-section">
                  <h3>OUR SERVICES</h3>
                  <ul className="services-list">
                    <li>WEB DEVELOPMENT</li>
                    <li>MOBILE APP DEVELOPMENT</li>
                    <li>CUSTOMIZED SOFTWARES</li>
                    <li>ERP SOLUTIONS</li>
                    <li>HRM SOLUTIONS</li>
                  </ul>
                </div>

                <div className="info-section">
                  <h3>USEFUL LINKS</h3>
                  <ul className="links-list">
                    <li><Link to="/about">ABOUT US</Link></li>
                    <li><Link to="/contact">CONTACT US</Link></li>
                    <li><Link to="/blog">BLOG</Link></li>
                  </ul>
                </div>

                <div className="info-section">
                  <h3>NEWSLETTER</h3>
                  <form className="newsletter-form">
                    <input type="email" placeholder="EMAIL ADDRESS" required />
                    <button type="submit" className="btn secondary">SUBSCRIBE</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <h3>EIO Digital Solutions</h3>
              <p>Transforming ideas into digital reality with innovative solutions and cutting-edge technology.</p>
              <div className="social-icons">
                <a href="#" className="social-icon"><FaInstagram /></a>
                <a href="#" className="social-icon"><FaLinkedin /></a>
                <a href="#" className="social-icon"><FaTwitter /></a>
                <a href="#" className="social-icon"><FaFacebook /></a>
              </div>
              <p className="copyright">© 2025 EIO. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ContactPage;