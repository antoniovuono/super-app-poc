import { NavigationContainer } from '@react-navigation/native';
import { ShoppingStack } from './shopping.stack.routes';

export function ShoppingNavigators() {
  return (
    <NavigationContainer>
      <ShoppingStack />
    </NavigationContainer>
  );
}
