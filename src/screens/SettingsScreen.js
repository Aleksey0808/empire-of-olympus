import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ImageBackground,
  Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useSound } from '../context/SoundProvider';
import { Linking } from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const { isMusicOn, setIsMusicOn, isSoundOn, playClickSound, setIsSoundOn } = useSound();

  const toggleMusic = () => {
    setIsMusicOn(prev => !prev);
    isSoundOn && playClickSound()
  };

  const toggleSound = () => {
    setIsSoundOn(!isSoundOn)
    isSoundOn && playClickSound();
  };

  const handlePolicy = () => {
    Linking.openURL('https://fundexio.icu/empireofolympus-policy');
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header screen={'settings'} show={false} navigation={navigation} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.boardWrapper}>
          <View style={styles.musicWrapper}>
            <View style={styles.musicRow}>
              <TouchableOpacity onPress={handlePolicy}>
                <Image source={require('../../assets/settings/clisk.png')} style={styles.musicImage} />
              </TouchableOpacity>
              <Switch
                trackColor={{ false: '#0a3ea5ff', true: '#B10047' }}
                thumbColor={isSoundOn ? '#fff' : '#f4f3f4'}
                ios_backgroundColor="#0a3ea5ff"
                onValueChange={toggleSound}
                value={isSoundOn}
                style={styles.switch}
              />
            </View>
            <View style={styles.musicRow}>
              <TouchableOpacity onPress={handlePolicy}>
                <Image source={require('../../assets/settings/music.png')} style={styles.musicImage} />
              </TouchableOpacity>
              <Switch
                trackColor={{ false: '#0a3ea5ff', true: '#B10047' }}
                thumbColor={isMusicOn ? '#fff' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleMusic}
                value={isMusicOn}
                style={styles.switch}
              />
            </View>
          </View>
          
          <Image source={require('../../assets/settings/board.png')} style={styles.board} />
          <TouchableOpacity style={styles.button} onPress={handlePolicy}>
            <Text style={styles.buttonText}>Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handlePolicy}>
            <Text style={styles.buttonText}>Terms of Use</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -80,
  },
  musicWrapper: {
    zIndex: 999,
    marginBottom: 20,
    gap:20
  },
  musicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '50%'
  },
  musicImage: {

    marginRight: 10, 
  },
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }], 
  },
  board: {
    position: 'absolute',
  },
  button: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
   
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '600',
    color: '#e7e7e7ff',
    marginLeft: 12,
    // textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
});

export default SettingsScreen;