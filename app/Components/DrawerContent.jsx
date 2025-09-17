import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet,useColorScheme } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


const DrawerContent = ({navigation}) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const dynamicStyles = styles(isDarkMode);

  const handleLogout = async () => {
      try {
        await AsyncStorage.clear(); // Clear all stored tokens
        console.log('Logged out successfully.');
        navigation.navigate('Login'); // Redirect to Login screen
      } catch (error) {
        console.error('Error during logout:', error);
      }
    };

  return (
    <View style={dynamicStyles.container}>
      <Text style={dynamicStyles.header}>Menu</Text>
      
      <TouchableOpacity style={dynamicStyles.item} onPress={() => navigation.navigate('Home')}>
        <Entypo name="home" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text } />
        <Text style={dynamicStyles.itemText}>Home</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={dynamicStyles.item} onPress={() => navigation.navigate('Account')}>
        <Ionicons name="person-sharp" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text } />
        <Text style={dynamicStyles.itemText}>Account</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={dynamicStyles.item}>
        <MaterialCommunityIcons name="cog" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text } />
        <Text style={dynamicStyles.itemText}>Settings</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={dynamicStyles.item} onPress={() => navigation.navigate('PrivacyPolicy')}>
        <MaterialIcons name="policy" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text } />
        <Text style={dynamicStyles.itemText}>Privacy Policy</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={dynamicStyles.item} onPress={() => navigation.navigate('BugReport')}>
        <Entypo name="bug" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text } />
        <Text style={dynamicStyles.itemText}>Bug Report</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleLogout} style={dynamicStyles.item}>
        <MaterialIcons name="exit-to-app" size={30} color={isDarkMode ? Colors.dark.text : Colors.light.text }/>
        <Text style={dynamicStyles.itemText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = (isDarkMode) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: isDarkMode? Colors.dark.text : Colors.light.text,
  },
  item: {
    flexDirection: 'row',
    spaceBetween: 10,
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 15,
    padding: 15,
    marginTop: 15,

  },
  itemText: {
    marginLeft: 10,
    fontSize: 18,
    color: isDarkMode ? Colors.dark.text : Colors.light.text,
    fontWeight: 'bold',
  },
});

export default DrawerContent;