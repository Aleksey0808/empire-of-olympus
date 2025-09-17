import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { isSoundOn, playClickSound } = useSound();
  
  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.nextButton} onPress={() => {
          navigation.navigate('Settings');
          isSoundOn && playClickSound();
        }}>
          <Image source={require('../../assets/header/settings.png')} />
        </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.container}>
        
        <TouchableOpacity onPress={() =>{
          navigation.navigate('Game');
          isSoundOn && playClickSound();

        }} style={styles.playButton}>
          <Image source={require('../../assets/play.png')} />
        </TouchableOpacity>
       
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: '100%',
    marginTop: 40,
    marginLeft: 20,
    alignItems: 'flex-start',
  },
  playButton: {
    marginBottom: 100,
  },
});

export default HomeScreen;