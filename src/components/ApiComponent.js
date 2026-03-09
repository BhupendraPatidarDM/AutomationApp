import React, { useState } from 'react';

/**
 * ApiComponent
 * Fetches data from a public API and displays it
 * All elements have id and data-testid attributes
 */
const ApiComponent = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setUsers(data.slice(0, 5)); // Get first 5 users
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" id="api-component" data-testid="api-section">
      <h2>API Data Fetch</h2>
      
      <div className="form-group">
        <button
          id="fetch-api-button"
          data-testid="fetch-api-button"
          onClick={fetchUsers}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Fetch Users'}
        </button>
      </div>

      {error && (
        <div id="api-error" data-testid="api-error" style={{ color: 'red' }}>
          Error: {error}
        </div>
      )}

      {users.length > 0 && (
        <div id="api-results" data-testid="api-results">
          <h3>Users List:</h3>
          <ul id="users-list" data-testid="users-list">
            {users.map((user) => (
              <li 
                key={user.id} 
                id={`user-${user.id}`}
                data-testid={`user-item-${user.id}`}
              >
                <strong data-testid={`user-name-${user.id}`}>{user.name}</strong>
                <br />
                Email: <span data-testid={`user-email-${user.id}`}>{user.email}</span>
                <br />
                Phone: <span data-testid={`user-phone-${user.id}`}>{user.phone}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ApiComponent;
