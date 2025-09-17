import React from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableWithoutFeedback, TouchableOpacity } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 
import { useGame } from '../context/GameContext'

const { width, height } = Dimensions.get('window');

const GameModal = ({ title, navigation, isVisible, onClose, retry }) => {
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();
  const { coins, loseCoins, lives, addLives } = useGame();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose} 
    >
        <View style={styles.overlay}>
          {title === 'Paused' &&
            <TouchableOpacity style={{position: 'absolute', top: 40, left: 20}} onPress={() => {
              onClose()
              isSoundOn && playClickSound();
              }
            }>
                <Image source={require('../../assets/header/back.png')} />
            </TouchableOpacity>
          }
          {title === 'Level Completed' &&
            <>
              <Image style={{position: 'absolute', bottom: 0}} source={require('../../assets/modal/treasure.png')} />
              <Image style={{position: 'absolute', top: 0, left: 0}} source={require('../../assets/modal/lightning.png')} />
              <Image style={{position: 'absolute', bottom: 0, right: 0}} source={require('../../assets/modal/lightning2.png')} />
            </>
          }
          {title === 'Game Over' &&
            <>
              <Image style={{position: 'absolute', top: 0, left: 0}} source={require('../../assets/modal/lightning.png')} />
              <Image style={{position: 'absolute', bottom: 0, right: 0}} source={require('../../assets/modal/lightning2.png')} />
            </>
          }
          <View style={styles.board}>
              <Image style={styles.imageBoard} source={require('../../assets/modal/board.png')} />
              <Text style={[styles.title, {fontFamily: fonts.regular}]}>{title}</Text>
            <View style={styles.wrapperButtons}>
               <TouchableOpacity style={styles.nextButton} onPress={() => {
                navigation.navigate('Home');
                onClose();
                isSoundOn && playClickSound();
                }
              }>
                  <Image source={require('../../assets/modal/home.png')} />
              </TouchableOpacity>
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                  if (lives === 0) {
                    return;
                  } else {
                    onClose();
                    retry();
                    isSoundOn && playClickSound();
                  }
                }}>
                  <Image source={require('../../assets/modal/retry.png')} />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.coinsButton} onPress={() => {
              if (coins >= 10 && lives < 3) {
                addLives(1);
                loseCoins(10);
                onClose();
                isSoundOn && playClickSound();
              }
                
              }}>
                <Image source={require('../../assets/modal/button.png')} />
            </TouchableOpacity>
          </View>
         
        </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  board: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    color: '#B10047',
    marginHorizontal: 40,
    textAlign: 'center',
  },
  imageBoard: {
    position: 'absolute'
  },
  header: {
    position: 'absolute',
  },
  wrapperButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginTop: 10,
    marginBottom: 10,
  }
});

export default GameModal;