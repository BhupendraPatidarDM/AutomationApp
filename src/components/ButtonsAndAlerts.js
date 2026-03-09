import React, { useState } from 'react';

/**
 * ButtonsAndAlerts Component
 * Contains various button types and alert examples
 * All elements have id and data-testid attributes
 */
const ButtonsAndAlerts = () => {
  const [message, setMessage] = useState('');
  const [submitResult, setSubmitResult] = useState('');

  // Simple Alert
  const handleSimpleAlert = () => {
    alert('This is a simple alert!');
    setMessage('Simple alert was shown');
  };

  // Confirmation Alert
  const handleConfirmAlert = () => {
    const result = window.confirm('Are you sure you want to proceed?');
    setMessage(result ? 'User confirmed' : 'User cancelled');
  };

  // Prompt Alert
  const handlePromptAlert = () => {
    const userInput = window.prompt('Please enter your name:');
    if (userInput !== null) {
      setMessage(userInput ? `Hello, ${userInput}!` : 'No name entered');
    } else {
      setMessage('Prompt was cancelled');
    }
  };

  // Submit Button Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitResult('Form submitted successfully!');
    setTimeout(() => setSubmitResult(''), 3000);
  };

  return (
    <div className="section" id="buttons-alerts" data-testid="buttons-section">
      <h2>Buttons and Alerts</h2>

      {/* Normal Button */}
      <div className="form-group">
        <button
          id="normal-button"
          data-testid="normal-button"
          onClick={() => setMessage('Normal button clicked')}
        >
          Normal Button
        </button>
      </div>

      {/* Disabled Button */}
      <div className="form-group">
        <button
          id="disabled-button"
          data-testid="disabled-button"
          disabled
        >
          Disabled Button
        </button>
      </div>

      {/* Alert Buttons */}
      <div className="form-group">
        <h3>Alert Examples</h3>
        
        <button
          id="simple-alert-button"
          data-testid="simple-alert-button"
          onClick={handleSimpleAlert}
        >
          Show Simple Alert
        </button>

        <button
          id="confirm-alert-button"
          data-testid="confirm-alert-button"
          onClick={handleConfirmAlert}
        >
          Show Confirmation
        </button>

        <button
          id="prompt-alert-button"
          data-testid="prompt-alert-button"
          onClick={handlePromptAlert}
        >
          Show Prompt
        </button>
      </div>

      {/* Submit Form */}
      <div className="form-group">
        <form id="test-form" data-testid="test-form" onSubmit={handleSubmit}>
          <input
            type="text"
            id="form-input"
            data-testid="form-input"
            placeholder="Enter some text"
          />
          <button
            type="submit"
            id="submit-button"
            data-testid="submit-button"
          >
            Submit Form
          </button>
        </form>
        {submitResult && (
          <p id="submit-result" data-testid="submit-result" style={{ color: 'green' }}>
            {submitResult}
          </p>
        )}
      </div>

      {/* Message Display */}
      {message && (
        <div id="button-message" data-testid="button-message">
          <strong>Message:</strong> {message}
        </div>
      )}
    </div>
  );
};

export default ButtonsAndAlerts;
