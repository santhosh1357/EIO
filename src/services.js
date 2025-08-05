import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './home.css'; // Reuse existing styles
import { FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import logoImage from '../src/eio.jpg'; // Adjust path to your logo

// Import actual service images (replace with your image paths)
import webDevImg from '../src/assets/images/web-dev.jpg'; // Example path
import mobileAppImg from '../src/assets/images/mobile-app.png'; // Example path
import customSoftImg from '../src/assets/images/custom-softwares.jpg'; // Example path
import erpImg from '../src/assets/images/erp-solutions.png'; // Example path
import hrmImg from '../src/assets/images/hrm-solutions.jpg'; // Example path
import digitalMarketingImg from '../src/assets/images/digital-marketing.jpg'; // Example path
import hospitalImg from '../src/assets/images/hospital-management.jpg'; // Example path
import lmsImg from '../src/assets/images/lms-softwares.png'; // Example path
// import billingImg from '../src/assets/images/billing-softwares.jpg'; // Example path
// import eCommerceImg from '../src/assets/images/e-commerce.jpg'; // Example path
// import _3dPrintingImg from '../src/assets/images/3d-printing.jpg'; // Example path
// import pcbImg from '../src/assets/images/pcb-designing.png'; // Example path

// Import Fi icons for sidebar
import { FiMenu, FiX, FiHome, FiBriefcase, FiSettings, FiUser, FiCalendar } from 'react-icons/fi';

const Services = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDateTime] = useState(new Date());

  const services = [
    { name: "Web Development", image: webDevImg },
    { name: "Mobile App Development", image: mobileAppImg },
    { name: "Customized Softwares", image: customSoftImg },
    { name: "ERP Solutions", image: erpImg },
    { name: "HRM Solutions", image: hrmImg },
    { name: "Digital Marketing", image: digitalMarketingImg },
    { name: "Hospital Management", image: hospitalImg },
    { name: "LMS Softwares", image: lmsImg },
    // { name: "Billing Softwares", image: billingImg },
    // { name: "E-Commerce Services", image: eCommerceImg },
    // { name: "3D Printing Services", image: _3dPrintingImg },
    // { name: "PCB Designing", image: pcbImg }
  ];

  return (
    <div className="home-page">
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
            {/* <Link to="/works" className="sidebar-item">
              <FiBriefcase className="sidebar-icon" />
              <span>Works</span>
            </Link> */}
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
              <span>{currentDateTime.toLocaleDateString()}</span>
              <span>{currentDateTime.toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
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
              {/* Theme toggle can be added if needed */}
            </div>
          </div>
        </nav>

        <section className="services-section" style={{ background: 'linear-gradient(135deg, #2a1a3d, #4b2e83)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-label">Our Services</span>
              <h2>What We Offer</h2>
              <p className="section-description">Explore the comprehensive range of innovative services we provide</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <div className="service-card" key={index}>
                  <div className="service-image">
                    <img src={service.image} alt={service.name} />
                  </div>
                  <h3>{service.name}</h3>
                  <Link to={`/services/${service.name.toLowerCase().replace(/ /g, '-')}`} className="portfolio-link">
                    Learn More
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="floating-shapes"></div>
        </section>

        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <span className="about-text">About us</span>
              <p>Welcome to our portfolio! We are EIO, a passionate digital solutions team.</p>
              <div className="social-icons">
                <a href="#" className="social-icon"><FaInstagram /></a>
                <a href="#" className="social-icon"><FaLinkedin /></a>
                <a href="#" className="social-icon"><FaTwitter /></a>
                <a href="#" className="social-icon"><FaFacebook /></a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Services;