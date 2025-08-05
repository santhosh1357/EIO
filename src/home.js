import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './home.css';
import logoImage from '../src/eio.jpg'; // Adjust path to your logo

// Import icons
import { 
  FiArrowRight, 
  FiMenu, 
  FiX, 
  FiMail, 
  FiPhone, 
  FiCalendar,
  FiSun,
  FiMoon,
  FiHome,
  FiBriefcase,
  FiSettings,
  FiUser
} from 'react-icons/fi';
import { 
  FaLinkedin, 
  FaFacebook, 
  FaInstagram, 
  FaTwitter, 
  FaWhatsapp 
} from 'react-icons/fa';

// Import images
import heroImage from '../src/eio.jpg'; // Replace with 3D avatar image
import portfolio1 from '../src/vattaram.jpg';
import portfolio2 from '../src/lms.jpg';
import portfolio3 from '../src/alumini.jpg';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode for purple theme

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  const portfolioItems = [
    {
      id: 1,
      title: "Vattaram (E-commerce)",
      category: "Web Development",
      description: "A scalable online store with seamless payment integration.",
      image: portfolio1,
      link: "/portfolio/ecommerce"
    },
    {
      id: 2,
      title: "Learning Management System",
      category: "Mobile Development",
      description: "A centralized system for delivering, tracking, and managing educational content and student progress.",
      image: portfolio2,
      link: "/portfolio/fitness"
    },
    {
      id: 3,
      title: "Alumni Portal",
      category: "Web Design",
      description: "An e-commerce site showcasing and selling unique regional products with a rich, animated user experience.",
      image: portfolio3,
      link: "/portfolio/corporate"
    }
  ];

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
            <button 
              className="mobile-menu-btn" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <FiMenu size={24} />
            </button>
            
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
          
          <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <div className="contact-details">
              <h3>Contact Us</h3>
              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>mysiokin@gmail.com</span>
              </div>
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>+91 98406254407</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <span className="welcome-text">WELCOME TO MY WORLD ✦</span>
              <h1>Hi, I'm EIO Team</h1>
              <h2>Digital Solutions Experts</h2>
              <p>Passionate digital experts, we create intuitive and visually appealing digital experiences. We transform ideas into seamless solutions that meet your expectations.</p>
              <div className="cta-buttons">
                <Link to="/portfolio" className="btn primary">My Projects</Link>
                <Link to="/contact" className="btn secondary">Contact Us</Link>
              </div>
            </div>
            <div className="hero-image">
              <img src={heroImage} alt="EIO Team Illustration" />
            </div>
          </div>
          <div className="floating-shapes"></div>
        </section>

        {/* Portfolio Section */}
        <section className="portfolio-section" id="portfolio">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Our Portfolio</span>
              <h2>Showcasing Our Best Work</h2>
              <p className="section-description">Explore our diverse range of successful projects</p>
            </div>
            
            <div className="portfolio-grid">
              {portfolioItems.map(item => (
                <div className="portfolio-card" key={item.id}>
                  <div className="portfolio-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="portfolio-content">
                    <span className="portfolio-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Link to={item.link} className="portfolio-link">View Project</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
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

export default Home;