import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSound } from '../context/SoundProvider';
import * as Progress from 'react-native-progress';

const Header = ({ onTimeUp, show, navigation, screen, isPaused, paused, times}) => {
  const { isSoundOn, playClickSound } = useSound();
  const [progress, setProgress] = useState(times);
  // const [paused, setPaused] = useState(false);
  // console.log(progress)

  useEffect(() => {
    if (times > 1) {
      setProgress(1);
    } else {
      setProgress(times);
    } 
  }, [times]);


  useEffect(() => {
  let interval;

  if (!paused) {
    interval = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          if (onTimeUp) onTimeUp();
          return 0;
        }
        return +(prev - 0.01).toFixed(4);
      });
    }, 600);
  }

  return () => clearInterval(interval);
}, [paused, onTimeUp]); 

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => {
          if (screen === 'game') {
            isPaused();
            isSoundOn && playClickSound();
          } else {
            navigation.goBack();
            isSoundOn && playClickSound();
          }
      }
      } style={styles.backButton}>
          <Image source={screen === 'game' ? require('../../assets/header/paused.png') : require('../../assets/header/back.png')} />
      </TouchableOpacity>
      {show&&
      <View style={styles.progressContainer}>
        <Image style={styles.progressImage} source={require('../../assets/header/progress.png')} />
        <Progress.Bar
          progress={progress}
          width={170} 
          height={19}
          color="#972d2d" 
          unfilledColor="#4deaef" 
          borderWidth={0} 
          borderRadius={0} 
          animated={true} 
        />
      </View>
      }
      <TouchableOpacity onPress={() => {
          navigation.navigate('Help');
          isSoundOn && playClickSound();
      }
      } style={styles.backButton}>
          <Image source={require('../../assets/header/help.png')} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 40,
    zIndex: 999,
    width: '100%'
  },
  backButton: {
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressImage: {
    position: 'absolute',
    zIndex: 999,
  }
});

export default Header;
