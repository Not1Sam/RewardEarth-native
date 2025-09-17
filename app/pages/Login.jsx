import React from 'react';
import { View, Text,StyleSheet, TouchableOpacity, useColorScheme, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Colors } from '../../constants/Colors';
import Form from '../Components/form';

const Login = ({ navigation }) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const dynamicStyles = styles(isDarkMode);

  return (
    <KeyboardAvoidingView
      style={dynamicStyles.pageContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView contentContainerStyle={dynamicStyles.scrollContainer}>
        <Form route="api/token/" method="Login" navigation={navigation} />

        <View style={dynamicStyles.switch}>
          <Text style={dynamicStyles.switchText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={dynamicStyles.link}>SignUp!</Text>
          </TouchableOpacity>
        </View>
        <View style={dynamicStyles.passwordReset}>
          <Text style={dynamicStyles.passwordResetText}>Forgot your password?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('PassRecov')}>
            <Text style={dynamicStyles.link}>Reset Password!</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = (isDarkMode) => StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -40,
    marginBottom: 20,
  },
  switchText: {
    color: isDarkMode ? Colors.dark.text : Colors.light.text,
    fontFamily: 'sans-serif',
    fontSize: 15,
    fontWeight: 'bold',
  },
  passwordReset: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  passwordResetText: {
    color: isDarkMode ? Colors.dark.text : Colors.light.text,
    fontFamily: 'sans-serif',
    fontSize: 15,
    fontWeight: 'bold',
  },
  link: {
    color: isDarkMode ? Colors.dark.title : Colors.light.title,
    fontFamily: 'sans-serif',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 5,
    textDecorationLine: 'underline',
  },
});