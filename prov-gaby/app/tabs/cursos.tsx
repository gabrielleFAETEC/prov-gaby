import styles from '@/constants/styles';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Text, View } from 'react-native';

export default function TelaCursos() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <FontAwesome6 name="photo-film" size={95} color="black" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Videos</Text>
        </View>
    );
}