import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Import all project images
import alumniPortalImg from '../src/alumini.jpg';
import lmsImg from '../src/lms.jpg';
import ecommerceImg from '../src/vattaram.jpg';
import aimsImg from '../src/aims.jpg';
import hrmImg from '../src/hr.jpg';
import jounralportal from '../src/journal.jpg';
import smartCityImg from '../src/logo.svg';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Define all projects data here
  const allProjects = [
    {
      id: 1,
      name: 'Alumni Portal',
      category: 'Web Application',
      description: 'A platform that connects former students, enabling networking, event updates, donations, and community engagement.',
      image: alumniPortalImg,
      details: {
        features: [
"✅ User registration & login for alumni.",

"📸 Batch-wise group photos and memory wall.",

"📅 Event listings for reunions and virtual meets.",

"💬 Community features for chatting and friend connections.",

"🎓 Career center for alumni job referrals and mentorship.",

"💝 Donation module for fundraising and scholarships.",

"🔍 Alumni search to find and connect with batchmates."
        ]
      }
    },
    {
      id: 2,
      name: 'Learning Management System',
      category: 'Education Platform',
      description: 'A centralized system for delivering, tracking, and managing educational content and student progress.',
      image: lmsImg,
      details: {
        features: [
          "Course management",
          "Student progress tracking",
          "Assessment tools",
          "Interactive learning modules"
        ]
      }
    },
    {
      id: 3,
      name: 'Vattaram (E-commerce)',
      category: 'E-commerce Solution',
      description: 'An e-commerce site showcasing and selling unique regional products with a rich, animated user experience.',
      image: ecommerceImg,
      details: {
        features: [
          "Product catalog",
          "Shopping cart",
          "Payment gateway integration",
          "Customer reviews"
        ]
      }
    },
    {
      id: 4,
      name: 'Aims Publications',
      category: 'Publishing System',
      description: 'A digital platform for publishing academic materials, books, and research content by AIMS.',
      image: aimsImg,
      details: {
        features: [
          "Content management",
          "Subscription services",
          "Digital reading interface",
          "Author dashboard"
        ]
      }
    },
    {
      id: 5,
      name: 'HR Management System',
      category: 'Enterprise Software',
      description: 'A software solution that streamlines employee management, recruitment, payroll, and performance tracking.',
      image: hrmImg,
      details: {
        features: [
          "Employee database",
          "Payroll processing",
          "Recruitment tools",
          "Performance analytics"
        ]
      }
    },
    {
      id: 6,
      name: 'Journal Portal',
      category: 'Medical Software',
      description: 'An online hub for publishing, reviewing, and accessing academic journals and research articles.',
      image: jounralportal,
      details: {
        features: [
          "Journal submission system",
          "Peer review workflow",
          "Article search",
          "Citation tools"
        ]
      }
    }
  ];

  // Find the project with the matching ID
  const project = allProjects.find(proj => proj.id === parseInt(id));

  if (!project) {
    return (
      <div className="project-details-page">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back to Portfolio
        </button>
        <h1>Project not found</h1>
      </div>
    );
  }

  return (
    <div className="project-details-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back to Portfolio
      </button>
      
      <div className="project-header">
        <h1>{project.name}</h1>
        <p className="project-category">{project.category}</p>
      </div>
      
      <div className="project-content">
        <div className="project-image-container">
          <img src={project.image} alt={project.name} className="project-image" />
        </div>
        
        <div className="project-info">
          <h2>Project Overview</h2>
          <p>{project.description}</p>
          
          <h2>Key Features</h2>
          <ul className="features-list">
            {project.details.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;