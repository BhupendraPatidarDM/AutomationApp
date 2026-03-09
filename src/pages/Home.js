import React from 'react';
import InputElements from '../components/InputElements';
import Dropdowns from '../components/Dropdowns';
import ButtonsAndAlerts from '../components/ButtonsAndAlerts';
import Tables from '../components/Tables';
import MouseActions from '../components/MouseActions';
import IframeExample from '../components/IframeExample';
import FormValidation from '../components/FormValidation';

/**
 * Home Page
 * Main page with all testing components
 */
const Home = () => {
  return (
    <div id="home-page" data-testid="home-page">
      <h1>Automation Testing Practice</h1>
      <p>This application contains various UI elements for practicing automation testing with Playwright and Selenium.</p>
      
      <InputElements />
      <Dropdowns />
      <ButtonsAndAlerts />
      <Tables />
      <MouseActions />
      <IframeExample />
      <FormValidation />
    </div>
  );
};

export default Home;
