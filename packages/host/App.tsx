/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigators } from './src/navigation';

function App() {
  return (
    <SafeAreaProvider>
      <AppNavigators />
    </SafeAreaProvider>
  );
}

export default App;
