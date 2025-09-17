import React, { useEffect, useState, useRef } from 'react';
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
import Header from '../components/Header';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext'
import { helpImage } from '../data/gameImage';
import GameModal from '../components/GameModal';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation }) => {
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();
  const { coins, addCoins, lives, removeLives } = useGame();
  const [correct, setCorrect] = useState(0);
  const [modalVisible, setModalVisible] = useState(false)
  const [randomCcharacter, setRandomCcharacter] = useState(() =>
    helpImage[Math.floor(Math.random() * 4)]
  );
  const [title, setTitle] = useState('Paused')
  const [times, setTimes] = useState(1)

  // console.log(correct)

  useEffect(() => {
      if (correct === 10) {
       setModalVisible(true);
       setTitle('Level Completed')
      } 
    }, [correct]);

  const handleTimeUp = () => {
    // console.log('⏰ time out!');
    setModalVisible(true); 
    setTitle('Game Over')
  };

  const pressPalace = (item) => {
    if (item === randomCcharacter.id) {
      addCoins(10);
      setCorrect(prev => prev + 1)
      setRandomCcharacter(helpImage[Math.floor(Math.random() * 4)]);
    } else {
      removeLives(1);
      setRandomCcharacter(helpImage[Math.floor(Math.random() * 4)]);
    }
  }

  const returnGame = () => {
    setCorrect(0);
    setRandomCcharacter(helpImage[Math.floor(Math.random() * helpImage.length)]);
    setModalVisible(false);
    setTimes(prev => prev + 1); 
  };

  const shuffledHelpImage = [...helpImage].sort(() => Math.random() - 0.5);

  const renderPalace = (item) => {

    return(
      <TouchableOpacity 
        key={item.id}
        style={styles.renderIem}
        onPress={() => {
          pressPalace(item.id)
        }}
      >
        <Image key={item.id} source={item.palace} />
      </TouchableOpacity>
    )
  }

  useEffect(() => { 
    if (lives < 1) {
      setModalVisible(true);
      setTitle('Game Over');
    }
  }, [lives]);
  
  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header 
        show={true} 
        navigation={navigation} 
        onTimeUp={handleTimeUp}
        screen={'game'}
        isPaused={() => {
          setModalVisible(prev => !prev);
          setTitle('Paused');
        }}
        paused={modalVisible}
        times={times}
        />
      <View style={styles.header}>
        <View style={styles.liveWrapper}>
          <View style={styles.liveWrapper}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Image
                key={index}
                source={index < lives ? require('../../assets/header/live.png') : require('../../assets/header/noLive.png')}
              />
            ))}
          </View>
        </View>
        <Text style={[styles.textHeader, {fontFamily: fonts.regular}]}>{correct}\10</Text>
        <View style={styles.wrapperCoins}>
          <Image style={styles.board} source={require('../../assets/header/coins.png')} />
          <Text style={[styles.coins, {fontFamily: fonts.regular}]}>{coins}</Text>
        </View>
      </View>
      
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        >
          <SafeAreaView style={styles.container}>
        <Image style={styles.character} source={randomCcharacter.bigCharacter} />
        <View style={styles.wrapperRender}>
          {shuffledHelpImage.map(renderPalace)}
        </View>
        <GameModal
        onClose={() => setModalVisible(false)}
        isVisible={modalVisible}
        title={title}
        retry={returnGame}
        navigation={navigation}
        />
        
      </SafeAreaView>
      </ScrollView>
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
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  textHeader: {
    fontSize: 32,
    color: '#B10047',
  },
  wrapperCoins: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coins: {
    fontSize: 22,
    color: '#B10047',
    position: 'absolute',
    right: 20,
  },
  board: {
   
  },
  character: {
    marginTop: 20,
    marginBottom: 20,
    height: 300,
    width: 260,
  },
  wrapperRender: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
    marginBottom: 60,
    paddingHorizontal: 20,
  },
  renderIem: {

  },
});

export default GameScreen;