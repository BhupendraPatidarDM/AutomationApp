import React, { useState } from 'react';

/**
 * Dropdowns Component
 * Contains static, dynamic, and multi-select dropdowns
 * All elements have id and data-testid attributes
 */
const Dropdowns = () => {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  // Dynamic cities based on country selection
  const citiesByCountry = {
    usa: ['New York', 'Los Angeles', 'Chicago', 'Houston'],
    uk: ['London', 'Manchester', 'Birmingham', 'Liverpool'],
    canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
    australia: ['Sydney', 'Melbourne', 'Brisbane', 'Perth']
  };

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
    setSelectedCity(''); // Reset city when country changes
  };

  const handleMultiSelectChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    setSelectedLanguages(selected);
  };

  return (
    <div className="section" id="dropdowns" data-testid="dropdown-section">
      <h2>Dropdowns</h2>

      {/* Static Dropdown */}
      <div className="form-group">
        <label htmlFor="country-select">Select Country (Static):</label>
        <select
          id="country-select"
          data-testid="country-select"
          value={selectedCountry}
          onChange={handleCountryChange}
        >
          <option value="" data-testid="country-option-default">Select a country</option>
          <option value="usa" data-testid="country-option-usa">United States</option>
          <option value="uk" data-testid="country-option-uk">United Kingdom</option>
          <option value="canada" data-testid="country-option-canada">Canada</option>
          <option value="australia" data-testid="country-option-australia">Australia</option>
        </select>
      </div>

      {/* Dynamic Dropdown */}
      <div className="form-group">
        <label htmlFor="city-select">Select City (Dynamic):</label>
        <select
          id="city-select"
          data-testid="city-select"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedCountry}
        >
          <option value="" data-testid="city-option-default">
            {selectedCountry ? 'Select a city' : 'Select country first'}
          </option>
          {selectedCountry && citiesByCountry[selectedCountry]?.map((city, index) => (
            <option 
              key={city} 
              value={city.toLowerCase()}
              data-testid={`city-option-${city.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Multi-Select Dropdown */}
      <div className="form-group">
        <label htmlFor="language-select">Select Languages (Multi-select):</label>
        <select
          id="language-select"
          data-testid="language-select"
          multiple
          size="5"
          value={selectedLanguages}
          onChange={handleMultiSelectChange}
        >
          <option value="javascript" data-testid="language-option-javascript">JavaScript</option>
          <option value="python" data-testid="language-option-python">Python</option>
          <option value="java" data-testid="language-option-java">Java</option>
          <option value="csharp" data-testid="language-option-csharp">C#</option>
          <option value="ruby" data-testid="language-option-ruby">Ruby</option>
          <option value="go" data-testid="language-option-go">Go</option>
        </select>
        <small>Hold Ctrl (Windows) or Cmd (Mac) to select multiple</small>
      </div>

      {/* Display selected values */}
      <div id="dropdown-display" data-testid="dropdown-display">
        <h3>Selected Values:</h3>
        <p id="selected-country" data-testid="selected-country">
          Country: {selectedCountry || 'None'}
        </p>
        <p id="selected-city" data-testid="selected-city">
          City: {selectedCity || 'None'}
        </p>
        <p id="selected-languages" data-testid="selected-languages">
          Languages: {selectedLanguages.length > 0 ? selectedLanguages.join(', ') : 'None'}
        </p>
      </div>
    </div>
  );
};

export default Dropdowns;
