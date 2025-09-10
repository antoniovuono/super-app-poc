import { createStackNavigator } from '@react-navigation/stack';
import { Home } from '../screens/Home';
import { ProductDetail } from '../screens/ProductDetail';

const { Navigator, Screen } = createStackNavigator();

export default function ShoppingStack() {
  return (
    <Navigator>
      <Screen name="Shopping.Home" component={Home} />
      <Screen name="ProductDetail" component={ProductDetail} />
    </Navigator>
  );
}
