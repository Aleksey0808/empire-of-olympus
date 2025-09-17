
import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { navigationRef, replace } from './navigationRef';
import { GameProvider } from "./src/context/GameContext"; 
import { FontProvider } from "./src/context/FontContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import HelpScreen from "./src/screens/HelpScreen";
import GameScreen from "./src/screens/GameScreen";

const Stack = createStackNavigator();

export default function App() {

useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  return (
    <SoundProvider>
    <FontProvider>
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} /> 
          <Stack.Screen name="Help" component={HelpScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />  
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
    </FontProvider>
    </SoundProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#451f7e", 
    position: "absolute",
    bottom: 0,
    height: 80,
    // borderTopRightRadius: 24,
    // borderTopLeftRadius: 24,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    color: "#fff",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
