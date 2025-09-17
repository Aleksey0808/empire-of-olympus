import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/suez-one/useFonts';
import { SuezOne_400Regular } from '@expo-google-fonts/suez-one/400Regular';
// import { SuezOne_500Medium } from '@expo-google-fonts/suez-one/500Medium';
// import { SuezOne_600SemiBold } from '@expo-google-fonts/suez-one/600SemiBold';
// import { SuezOne_700Bold } from '@expo-google-fonts/suez-one/700Bold';
// import { SuezOne_800ExtraBold } from '@expo-google-fonts/suez-one/800ExtraBold'; 

const FontContext = createContext();

export const FontProvider = ({ children }) => {
  const [fontsLoaded, error] = useFonts({
    SuezOne_400Regular,
    // SuezOne_500Medium,
    // SuezOne_600SemiBold,
    // SuezOne_700Bold,
    // SuezOne_800ExtraBold
  });

  if (!fontsLoaded && !error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    console.error('Font loading error:', error);
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'SuezOne_400Regular',
        // medium: 'SuezOne_500Medium',
        // bold: 'SuezOne_800ExtraBold',
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);