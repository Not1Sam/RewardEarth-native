import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Colors } from '../../constants/Colors';
import Form from '../Components/form';

const SignUp = ({ navigation }) => {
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
        <Form route="api/user/signup/" method="SignUp" navigation={navigation} />

        <View style={dynamicStyles.switch}>
          <Text style={dynamicStyles.switchText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={dynamicStyles.link}>Login!</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUp;

const styles = (isDarkMode) => StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100, // Add padding to ensure content is not hidden by the keyboard
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDarkMode ? Colors.dark.text : Colors.light.text,
    marginBottom: 20,
  },
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  switchText: {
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