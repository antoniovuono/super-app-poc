import { useNavigation } from '@react-navigation/native';
import { Text, TouchableOpacity, View } from 'react-native';

export function ProductDetail() {
  const { navigate, goBack } = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'pink',
      }}
    >
      <Text>Product Page</Text>

      <TouchableOpacity onPress={goBack}>
        <Text>Voltar para home</Text>
      </TouchableOpacity>
    </View>
  );
}
