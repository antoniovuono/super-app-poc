import { NavigationContainer } from '@react-navigation/native';
import { MainTabs } from './app.tabs.routes';

export function AppNavigators() {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
}
