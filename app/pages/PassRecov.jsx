import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet,TextInput,useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';

const PassRecov = () => {
    
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';
    const dynamicStyles = style(isDarkMode);

    return(
        <View style = {dynamicStyles.page}>
            <View style={dynamicStyles.container} > 
                <Text style={dynamicStyles.title}>Password Recovery</Text>
                <Text style={dynamicStyles.info}>It Looks like you forgot your Password</Text>
                <Text style={dynamicStyles.info}>To reset your password enter your email,we will send you an email</Text>
            </View>
            <View style={dynamicStyles.inputs}>
                <TextInput 
                    style={dynamicStyles.input}
                    placeholder='Enter Your Email'
                    required
                    placeholderTextColor={isDarkMode ? Colors.dark.input_text : Colors.light.input_text}
                />
            </View>
            <TouchableOpacity style={dynamicStyles.submitButton}>
                <Text style={dynamicStyles.submitText}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
};
export default PassRecov;

const style = (isDarkMode) =>StyleSheet.create({

    page:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: isDarkMode ? Colors.dark.background : Colors.light.background,
    },
    container:{
        padding: 16,
        paddingVertical: 40,
        backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: -50,
    },
    title:{
        fontFamily: 'sans-serif',
        fontSize: 55,
        fontWeight: 'bold',
        textAlign: 'center',
        color: isDarkMode ? Colors.dark.title : Colors.light.title,
        marginBottom: 10,
    },
    info:{
        marginTop:20,
        fontFamily:'sans-serif',
        fontSize: 20,
        fontWeight:'bold',
        color:'white',
        textAlign:'center',
        justifyContent:'center'
    },

    inputs:{
        padding: 10,
        paddingHorizontal:20,
        backgroundColor: isDarkMode ? Colors.dark.card : Colors.light.card,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop:50
    },

    input: {
        flexDirection: 'row',
        backgroundColor: isDarkMode ? Colors.dark.input : Colors.light.input,
        height: 45,
        width: 350,
        marginTop: 10,
        marginVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
        color: isDarkMode ? Colors.dark.input_text : Colors.light.input_text,
      },

    submitButton: {
        backgroundColor: isDarkMode ? Colors.dark.title : Colors.light.title,
        padding: 20,
        borderRadius: 15,
        paddingHorizontal: 36,
        margin: 30,
    },

    submitText: {
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fontSize: 30,
        color: isDarkMode ? Colors.dark.text : Colors.light.text,
    },

})