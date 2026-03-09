import React, { useState } from 'react';

/**
 * ModalAndLoader Component
 * Contains modal popup and loading spinner examples
 * All elements have id and data-testid attributes
 */
const ModalAndLoader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Modal handlers
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Loading button handler
  const handleLoadingButton = () => {
    setIsLoading(true);
    setLoadingMessage('Loading...');
    
    // Simulate async operation (3 seconds)
    setTimeout(() => {
      setIsLoading(false);
      setLoadingMessage('Loading complete!');
      setTimeout(() => setLoadingMessage(''), 2000);
    }, 3000);
  };

  return (
    <div className="section" id="modal-loader" data-testid="modal-loader-section">
      <h2>Modal and Loader</h2>

      {/* Modal */}
      <div className="form-group">
        <h3>Modal Popup</h3>
        <button
          id="open-modal-button"
          data-testid="open-modal-button"
          onClick={openModal}
        >
          Open Modal
        </button>

        {isModalOpen && (
          <div 
            id="modal-overlay" 
            data-testid="modal-overlay" 
            className="modal-overlay"
            onClick={closeModal}
          >
            <div 
              id="modal-content" 
              data-testid="modal-content" 
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3 id="modal-title" data-testid="modal-title">
                  Modal Title
                </h3>
                <button
                  id="close-modal-x"
                  data-testid="close-modal-x"
                  className="close-button"
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <p id="modal-text" data-testid="modal-text">
                  This is a modal dialog. You can put any content here.
                </p>
                <input
                  type="text"
                  id="modal-input"
                  data-testid="modal-input"
                  placeholder="Enter text in modal"
                />
              </div>
              <div className="modal-footer">
                <button
                  id="modal-cancel"
                  data-testid="modal-cancel"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  id="modal-confirm"
                  data-testid="modal-confirm"
                  onClick={() => {
                    alert('Modal confirmed!');
                    closeModal();
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Loading Spinner */}
      <div className="form-group">
        <h3>Loading Spinner</h3>
        <button
          id="loading-button"
          data-testid="loading-button"
          onClick={handleLoadingButton}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span id="spinner" data-testid="spinner" className="spinner"></span>
              Loading...
            </>
          ) : (
            'Start Loading'
          )}
        </button>
        {loadingMessage && (
          <p id="loading-message" data-testid="loading-message">
            {loadingMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default ModalAndLoader;
