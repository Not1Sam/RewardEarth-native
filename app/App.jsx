import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Nav from './Navigation/Stack.jsx';

const App = () => {
  return (
    <NavigationContainer>
      <Nav/>
    </NavigationContainer>
  );
}
export default App;