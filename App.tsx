import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from '@navigation/AppNavigator';
import { ThemeProvider, darkTheme, lightTheme } from '@theme/index';

function App() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const navigationTheme = scheme === 'dark' ? darkTheme.navigation : lightTheme.navigation;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider scheme={scheme}>
          <NavigationContainer theme={navigationTheme}>
            <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
            <AppNavigator />
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
