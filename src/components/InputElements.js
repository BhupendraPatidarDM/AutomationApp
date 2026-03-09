import React, { useState } from 'react';

/**
 * InputElements Component
 * Contains various input types for automation testing
 * All elements have id and data-testid attributes
 */
const InputElements = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    bio: '',
    age: '',
    file: null,
    date: '',
    time: '',
    newsletter: false,
    hobbies: [],
    gender: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'newsletter') {
        setFormData(prev => ({ ...prev, [name]: checked }));
      } else {
        // Multiple checkboxes (hobbies)
        setFormData(prev => ({
          ...prev,
          hobbies: checked
            ? [...prev.hobbies, value]
            : prev.hobbies.filter(h => h !== value)
        }));
      }
    } else if (type === 'file') {
      setFormData(prev => ({ ...prev, file: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="section" id="input-elements" data-testid="input-section">
      <h2>Input Elements</h2>
      
      {/* Text Input */}
      <div className="form-group">
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          data-testid="username-input"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
        />
      </div>

      {/* Email Input */}
      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          data-testid="email-input"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      {/* Password Input */}
      <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          data-testid="password-input"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      {/* Textarea */}
      <div className="form-group">
        <label htmlFor="bio">Bio:</label>
        <textarea
          id="bio"
          name="bio"
          data-testid="bio-textarea"
          placeholder="Tell us about yourself"
          rows="4"
          value={formData.bio}
          onChange={handleChange}
        />
      </div>

      {/* Number Input */}
      <div className="form-group">
        <label htmlFor="age">Age:</label>
        <input
          type="number"
          id="age"
          name="age"
          data-testid="age-input"
          placeholder="Enter age"
          min="1"
          max="120"
          value={formData.age}
          onChange={handleChange}
        />
      </div>

      {/* File Upload */}
      <div className="form-group">
        <label htmlFor="file-upload">Upload File:</label>
        <input
          type="file"
          id="file-upload"
          name="file"
          data-testid="file-input"
          onChange={handleChange}
        />
        {formData.file && (
          <span id="file-name" data-testid="file-name">
            Selected: {formData.file.name}
          </span>
        )}
      </div>

      {/* Date Picker */}
      <div className="form-group">
        <label htmlFor="date">Date:</label>
        <input
          type="date"
          id="date"
          name="date"
          data-testid="date-input"
          value={formData.date}
          onChange={handleChange}
        />
      </div>

      {/* Time Picker */}
      <div className="form-group">
        <label htmlFor="time">Time:</label>
        <input
          type="time"
          id="time"
          name="time"
          data-testid="time-input"
          value={formData.time}
          onChange={handleChange}
        />
      </div>

      {/* Single Checkbox */}
      <div className="form-group">
        <label>
          <input
            type="checkbox"
            id="newsletter"
            name="newsletter"
            data-testid="newsletter-checkbox"
            checked={formData.newsletter}
            onChange={handleChange}
          />
          Subscribe to newsletter
        </label>
      </div>

      {/* Multiple Checkboxes */}
      <div className="form-group">
        <label>Hobbies:</label>
        <div>
          <label>
            <input
              type="checkbox"
              id="hobby-reading"
              name="hobbies"
              data-testid="hobby-reading"
              value="reading"
              checked={formData.hobbies.includes('reading')}
              onChange={handleChange}
            />
            Reading
          </label>
          <label>
            <input
              type="checkbox"
              id="hobby-sports"
              name="hobbies"
              data-testid="hobby-sports"
              value="sports"
              checked={formData.hobbies.includes('sports')}
              onChange={handleChange}
            />
            Sports
          </label>
          <label>
            <input
              type="checkbox"
              id="hobby-music"
              name="hobbies"
              data-testid="hobby-music"
              value="music"
              checked={formData.hobbies.includes('music')}
              onChange={handleChange}
            />
            Music
          </label>
        </div>
      </div>

      {/* Radio Buttons */}
      <div className="form-group">
        <label>Gender:</label>
        <div>
          <label>
            <input
              type="radio"
              id="gender-male"
              name="gender"
              data-testid="gender-male"
              value="male"
              checked={formData.gender === 'male'}
              onChange={handleChange}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              id="gender-female"
              name="gender"
              data-testid="gender-female"
              value="female"
              checked={formData.gender === 'female'}
              onChange={handleChange}
            />
            Female
          </label>
          <label>
            <input
              type="radio"
              id="gender-other"
              name="gender"
              data-testid="gender-other"
              value="other"
              checked={formData.gender === 'other'}
              onChange={handleChange}
            />
            Other
          </label>
        </div>
      </div>

      {/* Display submitted values */}
      <div id="input-display" data-testid="input-display">
        <h3>Current Values:</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

export default InputElements;
