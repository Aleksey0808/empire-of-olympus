import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCoins = await AsyncStorage.getItem('coins');
        if (savedCoins !== null) setCoins(parseInt(savedCoins) || 0);
        const savedLives = await AsyncStorage.getItem('lives');
        if (savedLives !== null) setLives(parseInt(savedLives) || 0);
      } catch (e) {
        console.log('Error loading coins from AsyncStorage:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('coins', JSON.stringify(coins));
        await AsyncStorage.setItem('lives', JSON.stringify(lives));
      } catch (e) {
        console.log('Error saving coins to AsyncStorage:', e);
      }
    };
    saveData();
  }, [coins, lives]);

  const addCoins = (coin) => {
    setCoins(prev => prev + coin);
  };

  const addLives = (live) => {
    setLives(prev => {
      if (prev >= 3) {
        return
      } else {
        return prev + live
      }
    }
    );
  };

  const removeLives = (live) => {
    setLives(prev => Math.max(0, prev - live));
  };

  const loseCoins = () => {
    setCoins(prev => Math.max(0, prev - 5));
  };

  return (
    <GameContext.Provider value={{ coins, addCoins, loseCoins, addLives, removeLives, lives }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);