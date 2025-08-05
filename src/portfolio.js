import React, { useState, useEffect } from 'react';
import { Link, useNavigate  } from 'react-router-dom';
import { FiHome, FiBriefcase, FiSettings, FiUser, FiMenu, FiX, FiSun, FiMoon, FiCalendar } from 'react-icons/fi';
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import logoImage from '../src/eio.jpg'; // Adjust path to your logo

// Import actual project images (replace with your image paths)
import alumniPortalImg from '../src/alumini.jpg';
import lmsImg from '../src/lms.jpg';
import ecommerceImg from '../src/vattaram.jpg';
import aimsImg from '../src/aims.jpg';
import hrmImg from '../src/hr.jpg';
import jounralportal from '../src/journal.jpg';
import smartCityImg from '../src/logo.svg';

const PortfolioPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const navigate = useNavigate(); // Add this line inside the component

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const projects = [
    {
      id: 1,
      name: 'Alumni Portal',
      category: 'Web Application',
      description: 'A platform that connects former students, enabling networking, event updates, donations, and community engagement.',
      image: alumniPortalImg,
      link: '#',
      technologies: []
    },
    {
      id: 2,
      name: 'Learning Management System',
      category: 'Education Platform',
      description: 'A centralized system for delivering, tracking, and managing educational content and student progress.',
      image: lmsImg,
      link: '#',
      technologies: []
    },
    {
      id: 3,
      name: 'Vattaram (E-commerce)',
      category: 'E-commerce Solution',
      description: 'An e-commerce site showcasing and selling unique regional products with a rich, animated user experience.',
      image: ecommerceImg,
      link: '#',
      technologies: []
    },
    {
      id: 4,
      name: 'Aims Publications',
      category: 'Publishing System',
      description: 'A digital platform for publishing academic materials, books, and research content by AIMS.',
      image: aimsImg,
      link: '#',
      technologies: []
    },
    {
      id: 5,
      name: 'HR Management System',
      category: 'Enterprise Software',
      description: 'A software solution that streamlines employee management, recruitment, payroll, and performance tracking.',
      image: hrmImg,
      link: '#',
      technologies: []
    },
    {
      id: 6,
      name: 'Journal Portal',
      category: 'Medical Software',
      description: 'An online hub for publishing, reviewing, and accessing academic journals and research articles.',
      image: jounralportal,
      link: '#',
      technologies: []
    },

  ];

  const handleViewDetails = (projectId) => {
    navigate(`/project/${projectId}`);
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
              <span>{currentDateTime.toLocaleDateString()}</span>
              <span>{currentDateTime.toLocaleTimeString()}</span>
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
              <button className="theme-toggle" onClick={toggleDarkMode}>
                {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Portfolio Section */}
        <section className="services-section" style={{ background: 'linear-gradient(135deg, #2a1a3d, #4b2e83)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-label">Our Work</span>
              <h2>Portfolio</h2>
              <p className="section-description">Explore our collection of successful projects and solutions we've delivered to our clients.</p>
            </div>
            
            <div className="services-grid">
              {projects.map((project) => (
                <div className="service-card" key={project.id}>
                  <div className="service-image">
                    <img src={project.image} alt={project.name} />
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <button 
        onClick={() => handleViewDetails(project.id)}
        className="portfolio-link"
      >
        View Details
      </button>
    </div>
  ))}

            </div>
          </div>
          <div className="floating-shapes"></div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <span className="about-text">EIO Digital Solutions</span>
              <p>Transforming ideas into digital reality with innovative solutions and cutting-edge technology.</p>
              <div className="social-icons">
                <a href="#" className="social-icon"><FaInstagram /></a>
                <a href="#" className="social-icon"><FaLinkedin /></a>
                <a href="#" className="social-icon"><FaTwitter /></a>
                <a href="#" className="social-icon"><FaFacebook /></a>
              </div>
              <p className="copyright">© {new Date().getFullYear()} EIO. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PortfolioPage;