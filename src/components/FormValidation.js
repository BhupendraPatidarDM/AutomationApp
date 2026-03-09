import React, { useState } from 'react';

/**
 * FormValidation Component
 * Form with validation and error messages
 * All elements have id and data-testid attributes
 */
const FormValidation = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    age: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 18 || formData.age > 100) {
      newErrors.age = 'Age must be between 18 and 100';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: '',
          phone: '',
          age: ''
        });
      }, 3000);
    } else {
      setErrors(validationErrors);
      setSubmitted(false);
    }
  };

  return (
    <div className="section" id="form-validation" data-testid="validation-section">
      <h2>Form Validation</h2>
      
      <form 
        id="validation-form" 
        data-testid="validation-form" 
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="validation-fullname">Full Name:</label>
          <input
            type="text"
            id="validation-fullname"
            name="fullName"
            data-testid="validation-fullname"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'error-input' : ''}
          />
          {errors.fullName && (
            <span 
              id="error-fullname" 
              data-testid="error-fullname" 
              className="error-message"
            >
              {errors.fullName}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="validation-email">Email:</label>
          <input
            type="email"
            id="validation-email"
            name="email"
            data-testid="validation-email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error-input' : ''}
          />
          {errors.email && (
            <span 
              id="error-email" 
              data-testid="error-email" 
              className="error-message"
            >
              {errors.email}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="validation-password">Password:</label>
          <input
            type="password"
            id="validation-password"
            name="password"
            data-testid="validation-password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'error-input' : ''}
          />
          {errors.password && (
            <span 
              id="error-password" 
              data-testid="error-password" 
              className="error-message"
            >
              {errors.password}
            </span>
          )}
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label htmlFor="validation-confirm-password">Confirm Password:</label>
          <input
            type="password"
            id="validation-confirm-password"
            name="confirmPassword"
            data-testid="validation-confirm-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? 'error-input' : ''}
          />
          {errors.confirmPassword && (
            <span 
              id="error-confirm-password" 
              data-testid="error-confirm-password" 
              className="error-message"
            >
              {errors.confirmPassword}
            </span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="validation-phone">Phone (10 digits):</label>
          <input
            type="tel"
            id="validation-phone"
            name="phone"
            data-testid="validation-phone"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error-input' : ''}
          />
          {errors.phone && (
            <span 
              id="error-phone" 
              data-testid="error-phone" 
              className="error-message"
            >
              {errors.phone}
            </span>
          )}
        </div>

        {/* Age */}
        <div className="form-group">
          <label htmlFor="validation-age">Age (18-100):</label>
          <input
            type="number"
            id="validation-age"
            name="age"
            data-testid="validation-age"
            value={formData.age}
            onChange={handleChange}
            className={errors.age ? 'error-input' : ''}
          />
          {errors.age && (
            <span 
              id="error-age" 
              data-testid="error-age" 
              className="error-message"
            >
              {errors.age}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          id="validation-submit"
          data-testid="validation-submit"
        >
          Submit Form
        </button>

        {/* Success Message */}
        {submitted && (
          <div 
            id="validation-success" 
            data-testid="validation-success" 
            className="success-message"
          >
            Form submitted successfully!
          </div>
        )}
      </form>
    </div>
  );
};

export default FormValidation;
