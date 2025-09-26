import Botao from '@/components/Botao';
import styles from '@/constants/styles';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function TelaInicial() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <MaterialIcons name="photo-camera-front" size={100} color="#FF8dA1" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Faça o login antes de acessar suas fotos</Text>
            <Botao>
                <Link href="/stack/downloads" style={{ color: '#FF8dA1' }}>
                    Ir para Downloads
                </Link>
            </Botao>
            <Botao>
                <Link href="/" style={{ color: '#FF8dA1' }}>
                    Ir para Início
                </Link>
            </Botao>
        </View>
    );
}