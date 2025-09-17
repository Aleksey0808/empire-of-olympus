import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
          source={require('../../assets/background.png')}
          style={styles.backgroundImg}
        >
      <ScrollView style={{flex: 1}}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            navigation.navigate('Home');
          }}>
            <Image source={require('../../assets/header/back.png')} />
          </TouchableOpacity>
        </View>
      <SafeAreaView style={styles.container}>
          <Text style={[styles.text, {fontFamily: fonts.regular}]}>   
            Hello! In this game, you have the opportunity to improve your reaction and memory. You need to select the palace corresponding to the god within the allotted time. The level will be completed when you make the correct choice the required number of times. Good luck!
          </Text>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity style={styles.nextButton} onPress={() => {
              navigation.navigate('Home');
            }}>
              <Image source={require('../../assets/next.png')} />
            </TouchableOpacity>
          </View>
      </SafeAreaView>
      </ScrollView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
  },
  header: {
    width: '100%',
    marginTop: 40,
    marginLeft: 20,
    alignItems: 'flex-start',
  },
  text: { 
    fontSize: 32, 
    color: '#B10047', 
    textAlign: 'center', 
    marginTop: -60,
  },
  buttonWrapper: {
    width: '100%',
    marginTop: 20,
    alignItems: 'flex-end',
  },
  nextButton: {
    marginBottom: 20,
  },
});

export default WelcomeScreen;