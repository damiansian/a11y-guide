import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Home page
function Home() {
  return (
    <div className="page">
      <h1>Welcome to My Portfolio</h1>
      <h2>Featured Work</h2>
      
      <div className="projects">
        <div className="project-card">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23007bff' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EProject 1%3C/text%3E%3C/svg%3E" alt="Website Redesign project thumbnail" />
          <h3>Website Redesign</h3>
          <p className="low-contrast">A modern redesign of an e-commerce platform using React and Vite.</p>
        </div>

        <div className="project-card">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%28green' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EProject 2%3C/text%3E%3C/svg%3E" alt="Mobile App project thumbnail" />
          <h3>Mobile App</h3>
          <p className="low-contrast">An iOS and Android app built with React Native for task management.</p>
        </div>

        <div className="project-card">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ff6b6b' width='200' height='200'/%3E%3Ctext x='50%' y='50%' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EProject 3%3C/text%3E%3C/svg%3E" alt="Design System project thumbnail" />
          <h3>Design System</h3>
          <p className="low-contrast">A comprehensive component library with 50+ reusable UI components.</p>
        </div>
      </div>

      <button className="icon-button" aria-label="Search">
        🔍
      </button>
    </div>
  );
}

// About page
function About() {
  return (
    <div className="page">
      <h1>About Me</h1>
      
      <p className="low-contrast">
        I'm a full-stack developer with 5+ years of experience building web applications.
        I specialize in React, Node.js, and modern frontend tooling.
      </p>

      <h2>Skills</h2>
      <ul className="low-contrast">
        <li>JavaScript / React</li>
        <li>CSS & Responsive Design</li>
        <li>Node.js & Express</li>
        <li>Database Design</li>
        <li>DevOps & Deployment</li>
      </ul>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Ccircle cx='75' cy='75' r='75' fill='%23ddd'/%3E%3Ctext x='50%' y='50%' font-size='80' fill='%23999' text-anchor='middle' dy='.3em'%3E📷%3C/text%3E%3C/svg%3E"
        className="profile-pic"
        alt="Profile photo placeholder"
      />
      <p className="low-contrast">Photo placeholder</p>
    </div>
  );
}

// Contact page
function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page">
      <h1>Get In Touch</h1>
      
      <form onSubmit={handleSubmit} className="contact-form">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="form-input"
        />

        <label htmlFor="email">Email</label>
        <input 
          id="email"
          type="email" 
          name="email" 
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
          className="form-input"
        />

        <label htmlFor="message">Message</label>
        <textarea 
          id="message"
          name="message" 
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message here..."
          rows="5"
          required
          className="form-input"
        />

        <button type="submit" className="submit-btn">Send</button>
      </form>

      <p className="low-contrast">
        I typically respond within 24 hours.
      </p>
    </div>
  );
}

// Main App with navigation
export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p className="low-contrast">© 2026 My Portfolio. All rights reserved.</p>
      </footer>
    </BrowserRouter>
  );
}
