import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';

export function Home() {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'yellow',
      }}
    >
      <Text onPress={() => navigation.navigate('ProductDetail')}>
        Shopping Home
      </Text>
    </View>
  );
}
