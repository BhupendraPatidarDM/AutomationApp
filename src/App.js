import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

/**
 * Main App Component
 * Contains routing and navigation
 */
function App() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Router>
      <div className="App" id="app" data-testid="app">
        {/* Navigation Bar */}
        <nav id="navbar" data-testid="navbar">
          <div className="nav-container">
            <h1 id="app-title" data-testid="app-title">Automation Test App</h1>
            <ul id="nav-menu" data-testid="nav-menu">
              <li>
                <Link 
                  to="/" 
                  id="nav-home" 
                  data-testid="nav-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  id="nav-about" 
                  data-testid="nav-about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  id="nav-contact" 
                  data-testid="nav-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Sections Menu (visible only on Home page) */}
        <SectionsMenu scrollToSection={scrollToSection} />

        {/* Main Content */}
        <main id="main-content" data-testid="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer id="footer" data-testid="footer">
          <p id="footer-text" data-testid="footer-text">
            © 2026 Automation Testing Practice App. Built for testing purposes.
          </p>
        </footer>
      </div>
    </Router>
  );
}

/**
 * Sections Menu Component
 * Shows quick links to all sections on the Home page
 */
function SectionsMenu({ scrollToSection }) {
  const location = useLocation();
  
  // Only show sections menu on home page
  if (location.pathname !== '/') {
    return null;
  }

  const sections = [
    { id: 'input-elements', label: 'Input Elements' },
    { id: 'dropdowns', label: 'Dropdowns' },
    { id: 'buttons-alerts', label: 'Buttons & Alerts' },
    { id: 'tables', label: 'Tables' },
    { id: 'mouse-actions', label: 'Mouse Actions' },
    { id: 'iframe-example', label: 'iFrame' },
    { id: 'form-validation', label: 'Form Validation' }
  ];

  return (
    <div id="sections-menu" className="sections-menu" data-testid="sections-menu">
      <div className="sections-container">
        <h3>Quick Links to Sections:</h3>
        <div className="sections-links">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="section-link"
              data-testid={`section-link-${section.id}`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
