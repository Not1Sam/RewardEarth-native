import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DrawerNavigator from './Drawer.jsx';
import Login from '../pages/Login.jsx';
import PassRecov from '../pages/PassRecov.jsx';
import SignUp from '../pages/SignUp.jsx';
import NotFound from '../pages/NotFound.jsx';
import { ACCESS_TOKEN } from '../constants';

const Stack = createNativeStackNavigator();

export default function Nav() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem(ACCESS_TOKEN);
        if (token) {
          // If token exists, navigate to Drawer (Home)
          setInitialRoute('Drawer');
        } else {
          // If no token, navigate to Login
          setInitialRoute('Login');
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        setInitialRoute('Login'); // Default to Login on error
      }
    };

    checkAuth();
  }, []);

  // Show a loading screen while determining the initial route
  if (!initialRoute) {
    return null; // Or a loading spinner component
  }

  return (
    <Stack.Navigator initialRouteName={initialRoute}>
      <Stack.Screen name="Drawer" component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={Login} options={{ title: 'Login', headerShown: false }} />
      <Stack.Screen name="PassRecov" component={PassRecov} options={{ title: 'Password Recovery', headerShown: false }} />
      <Stack.Screen name="SignUp" component={SignUp} options={{ title: 'Sign Up', headerShown: false }} />
      <Stack.Screen name="NotFound" component={NotFound} options={{ title: 'Not Found', headerShown: false }} />
    </Stack.Navigator>
  );
}