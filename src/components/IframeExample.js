import React from 'react';

/**
 * IframeExample Component
 * Contains an iframe for testing
 * All elements have id and data-testid attributes
 */
const IframeExample = () => {
  return (
    <div className="section" id="iframe-example" data-testid="iframe-section">
      <h2>Iframe Example</h2>
      
      <div className="form-group">
        <p>Below is an embedded iframe:</p>
        <iframe
          id="test-iframe"
          data-testid="test-iframe"
          src="https://example.com"
          width="100%"
          height="400"
          title="Example Iframe"
          style={{ border: '1px solid #ccc' }}
        />
      </div>

      <div className="form-group">
        <p>You can also create a local iframe content:</p>
        <iframe
          id="local-iframe"
          data-testid="local-iframe"
          srcDoc="<html><body><h1 id='iframe-heading'>Hello from iframe!</h1><button id='iframe-button'>Click me</button></body></html>"
          width="100%"
          height="150"
          title="Local Iframe"
          style={{ border: '1px solid #ccc' }}
        />
      </div>
    </div>
  );
};

export default IframeExample;
