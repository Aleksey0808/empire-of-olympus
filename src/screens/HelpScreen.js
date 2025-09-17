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
import { helpImage } from '../data/gameImage';
import { useSound } from '../context/SoundProvider';

const { width } = Dimensions.get('window');

const HelpScreen = ({ navigation }) => {
  const { isSoundOn, playClickSound } = useSound();

  const renderPalace = (item) => {

    return(
      <View key={item.id} style={styles.wrapperItem}>
        <Image style={styles.imageItem} source={item.character} />
        <Image style={styles.imageItem} source={require('../../assets/arrow.png')} />
        <Image style={styles.imageItem} source={item.palace} />
      </View>
    )
  }
  
  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.nextButton} onPress={() => {
          navigation.goBack();
          isSoundOn && playClickSound();
        }}>
          <Image source={require('../../assets/header/back.png')} />
        </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.container}>
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        >
        <View style={styles.wrapperRender}>
          {helpImage.map(item => renderPalace(item))}
        </View>
        </ScrollView>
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
  wrapperRender: {
    flexDirection: 'column',
    gap: 20,
    marginBottom: 60,
    alignItems: 'center',
  },
  wrapperItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  imageItem: {

  },
});

export default HelpScreen;