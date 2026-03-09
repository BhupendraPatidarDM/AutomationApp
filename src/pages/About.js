import React from 'react';

/**
 * About Page
 * Information about the application
 */
const About = () => {
  return (
    <div id="about-page" data-testid="about-page" className="page">
      <h1 id="about-title" data-testid="about-title">About This Application</h1>
      
      <div id="about-content" data-testid="about-content">
        <p>
          This is a comprehensive React application designed specifically for 
          practicing automation testing with tools like Playwright and Selenium.
        </p>
        
        <h2>Features Included:</h2>
        <ul id="features-list" data-testid="features-list">
          <li data-testid="feature-inputs">Various input elements (text, password, date, file, etc.)</li>
          <li data-testid="feature-dropdowns">Static, dynamic, and multi-select dropdowns</li>
          <li data-testid="feature-buttons">Different button types and alert dialogs</li>
          <li data-testid="feature-tables">Static, sortable, and paginated tables</li>
          <li data-testid="feature-mouse">Mouse actions (drag-drop, hover, double-click, right-click)</li>
          <li data-testid="feature-modal">Modal popups and loading spinners</li>
          <li data-testid="feature-iframe">Iframe examples</li>
          <li data-testid="feature-api">API data fetching</li>
          <li data-testid="feature-validation">Form validation with error messages</li>
        </ul>

        <h2>Testing Benefits:</h2>
        <ul id="benefits-list" data-testid="benefits-list">
          <li data-testid="benefit-1">All elements have unique ID attributes</li>
          <li data-testid="benefit-2">Data-testid attributes for easy element selection</li>
          <li data-testid="benefit-3">Clean and predictable structure</li>
          <li data-testid="benefit-4">Covers most common web UI patterns</li>
        </ul>

        <div id="tech-stack" data-testid="tech-stack">
          <h2>Technology Stack:</h2>
          <p>
            <strong>Frontend:</strong> React 18 with functional components and hooks
            <br />
            <strong>Routing:</strong> React Router v6
            <br />
            <strong>Styling:</strong> Minimal CSS for clarity
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
