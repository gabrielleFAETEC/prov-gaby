import styles from '@/constants/styles'
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function TabInicial() {
    return (
        <View style={styles.centralizado}>
        <View style =  {{alignItems: 'center'}}>
            <MaterialIcons name="photo-library" size={95} color="black" />
            <Text style ={{fontSize: 20, fontWeight:700}}>Imagens</Text>
          </View>
        </View>
      );
    }
    