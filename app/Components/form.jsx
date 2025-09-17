import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity, useColorScheme, ActivityIndicator } from 'react-native';
//import {GoogleSignin} from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants'; // Corrected import path
import { Colors } from '../../constants/Colors';
import userIcon from '../../assets/images/user.png';
import emailIcon from '../../assets/images/email.png';
import passwordIcon from '../../assets/images/password.png';
import googleIcon from '../../assets/images/google.png';
import appleIcon from '../../assets/images/apple.png';

const Form = ({ route, method, navigation }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const dynamicStyles = styles(isDarkMode);

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMessage(''); // Clear previous error messages
    try {
      const data = { username, email, password };
      const response = await api.post(route, data);

      if (method === 'Login') {
        await AsyncStorage.clear(); // Clear AsyncStorage for testing
        await AsyncStorage.setItem(ACCESS_TOKEN, response.data.access); // Use the constant key
        console.log('Stored ACCESS_TOKEN:', response.data.access); // Debugging log
        const storedToken = await AsyncStorage.getItem(ACCESS_TOKEN); // Debugging log
        console.log('Confirmed Stored_ACCESS_TOKEN:', storedToken); // Debugging log
        await AsyncStorage.setItem(REFRESH_TOKEN, response.data.refresh);
        navigation.navigate('Drawer');
      } else {
        navigation.navigate('Login');
      }
    } catch (error) {
      console.error('Network Error:', error);
      setErrorMessage('An error occurred. Please try again.');
    }
  };

  const handleGoogleLogin = () => {
    //  Google OAuth 
  };

  const handleICloudLogin = () => {
    //  iCloud OAuth 
  };

  return (
    <View style={dynamicStyles.pageContainer}>
      <View style={dynamicStyles.container}>
        <Text style={dynamicStyles.title}>
          {method}
        </Text>
        <View style={dynamicStyles.underline}></View>
        <View style={dynamicStyles.inputs}>
          <View style={dynamicStyles.input}>
            <Image source={userIcon} style={dynamicStyles.icon} />
            <TextInput
              placeholder='Enter Your Username'
              value={username}
              onChangeText={setUsername}
              required
              placeholderTextColor={isDarkMode ? Colors.dark.input_text : Colors.light.input_text}
            />
          </View>
          {method === 'SignUp' && (
            <View style={dynamicStyles.input}>
              <Image source={emailIcon} style={dynamicStyles.icon} />
              <TextInput
                placeholder='Enter Your Email'
                value={email}
                onChangeText={setEmail}
                required
                placeholderTextColor={isDarkMode ? Colors.dark.input_text : Colors.light.input_text}
              />
            </View>
          )}
          <View style={dynamicStyles.input}>
            <Image source={passwordIcon} style={dynamicStyles.icon} />
            <TextInput
              placeholder='Enter Your Password'
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              required
              placeholderTextColor={isDarkMode ? Colors.dark.input_text : Colors.light.input_text}
            />
          </View>
        </View>

        <TouchableOpacity style={dynamicStyles.submitButton} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={dynamicStyles.submitText}>{method}</Text>}
        </TouchableOpacity>

        {errorMessage ? <Text style={dynamicStyles.error}>{errorMessage}</Text> : null}

        <View style={dynamicStyles.socialLogin}>
          <TouchableOpacity style={dynamicStyles.socialButton} onPress={handleGoogleLogin}>
            <Image source={googleIcon} style={dynamicStyles.socialIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={dynamicStyles.socialButton} onPress={handleICloudLogin}>
            <Image source={appleIcon} style={dynamicStyles.socialIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Form;

const styles = (isDarkMode) => StyleSheet.create({
  pageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
  },
  container: {
    padding: 25,
    paddingVertical: 50,
    backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  title: {
    fontFamily: 'sans-serif',
    fontSize: 60,
    fontWeight: 'bold',
    textAlign: 'center',
    color: isDarkMode ? Colors.dark.title : Colors.light.title,
    marginBottom: 10,
  },
  underline: {
    height: 6,
    width: 300,
    backgroundColor: isDarkMode ? Colors.dark.title : Colors.light.title,
    marginBottom: 15,
    borderRadius: 20,
  },
  inputs: {
    flexDirection: 'column',
  },
  input: {
    flexDirection: 'row',
    backgroundColor: isDarkMode ? Colors.dark.input : Colors.light.input,
    height: 45,
    width: 300,
    marginTop: 20,
    marginVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: isDarkMode ? Colors.dark.input_text : Colors.light.input_text,
  },
  icon: {
    padding: 9,
    marginTop: 12,
    marginRight: 10,
  },
  submitButton: {
    backgroundColor: isDarkMode ? Colors.dark.title : Colors.light.title,
    padding: 6,
    borderRadius: 15,
    paddingHorizontal: 36,
    margin: 20,
  },
  submitText: {
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    fontSize: 25,
    color: isDarkMode ? Colors.dark.text : Colors.light.card,
  },
  socialLogin: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    marginBottom:-10,
  },
  socialButton: {
    backgroundColor: isDarkMode ? Colors.dark.buttonBackground : Colors.light.buttonBackground,
    padding: 10,
    marginHorizontal:20,
    borderRadius: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  socialIcon: {
    width: 35,
    height: 35,
  },
  error: {
    color: 'red',
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },
});