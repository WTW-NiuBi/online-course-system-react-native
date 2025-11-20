import { StatusBar, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { useStyles } from './styles';
import { Detail } from './src/components/Detail';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <Text>111</Text>
      <Detail />
    </View>
  );
}

export default App;
