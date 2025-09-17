import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, useColorScheme, Modal } from "react-native";
import { Colors } from '../../constants/Colors';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCESS_TOKEN } from '../constants';
import points_icon from '../../assets/images/favicon.png';

const Home = ({ navigation }) => {
  const [points, setPoints] = useState(0);
  const [isScannerVisible, setScannerVisible] = useState(false); // State to control the camera modal
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const dynamicStyles = styles(isDarkMode);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem(ACCESS_TOKEN);
        if (!token) {
          console.log('No token found. Redirecting to Login.');
          if (navigation && navigation.navigate) {
            navigation.navigate('Login');
          }
        } else {
          console.log('Token found. Fetching points...');
          fetchPoints(token);
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      }
    };

    const fetchPoints = async (token) => {
      try {
        const response = await fetch('https://backend.bungus.fyi/api/user/Points/', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (response.ok) {
          console.log('Fetched points successfully:', data.points);
          setPoints(data.points);
        } else {
          console.error('Failed to fetch points:', data.message);
        }
      } catch (error) {
        console.error('Error fetching points:', error);
      }
    };

    checkAuth();
  }, [navigation]);

  const updatePoints = async (type) => {
    try {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        console.error('No token found. Cannot update points.');
        return;
      }

      const endpoint =
        type === 'add'
          ? 'https://backend.bungus.fyi/api/user/Points/add'
          : 'https://backend.bungus.fyi/api/user/Points/remove';

      console.log(`Updating points. Type: ${type}, Endpoint: ${endpoint}`);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ points: 1 }),
      });

      const data = await response.json();
      if (response.ok && data.Points !== undefined) {
        console.log(`Points updated successfully. New points: ${data.points}`);
        setPoints(data.Points); // Update points from the response
      } else {
        console.error('Failed to update points or invalid response:', data);
      }
    } catch (error) {
      console.error('Error updating points:', error);
    }
  };

  return (
    <View style={dynamicStyles.page}>
      <View style={dynamicStyles.header}>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          style={dynamicStyles.iconButton}
        >
          <FontAwesome6 name="bars" size={30} color={isDarkMode ? Colors.light.card : Colors.dark.card} />
        </TouchableOpacity>
        <View style={dynamicStyles.pnt_container}>
          <Text style={dynamicStyles.pointsText}>{points}</Text>
          <Image source={points_icon} style={dynamicStyles.logo} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingTop: 60, paddingBottom: 60 }}>
        <View style={dynamicStyles.buttonsContainer}></View>
      </ScrollView>

      <View style={dynamicStyles.footer}>
        <TouchableOpacity
          onPress={() => setScannerVisible(true)} // Open the camera modal
          style={dynamicStyles.iconButton}
        >
          <FontAwesome6 name="qrcode" size={50} color={isDarkMode ? Colors.light.card : Colors.dark.card} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Home;

const styles = (isDarkMode) => StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
    padding: 10,
    zIndex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
    borderTopEndRadius: 30,
    borderTopStartRadius: 30,
    paddingVertical: 10,
    paddingTop: 15,
    zIndex: 1,
    alignItems: 'center',
  },
  iconButton: {
    padding: 10,
  },
  pnt_container: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
    borderRadius: 15,
    padding: 2,
    marginRight: 5,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 15,
    marginLeft: 0,
    marginRight: 10,
  },
  pointsText: {
    fontFamily: 'arial',
    fontWeight: 'bold',
    fontSize: 30,
    color: isDarkMode ? Colors.light.card : Colors.dark.card,
    marginRight: 10,
    marginLeft: 10,
  },
});
