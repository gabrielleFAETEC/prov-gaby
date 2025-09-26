import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: 'Gabs Fotografia',
            title: 'Seja bem-vindo a Gabs Fotografia',
            drawerIcon: () => (
              <Ionicons name="home-outline" size={18} color="pink" />
          ),
          }}
        />
         <Drawer.Screen
                    name="form"
                    options={{
                        drawerLabel: 'Cadastro',
                        title: 'Cadastro',
                        drawerIcon: () => (
                            <Ionicons name="desktop-outline" size={18} color="pink" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="tabs"
                    options={{
                        drawerLabel: 'Configurações',
                        title: 'Ferramentas',
                        drawerIcon: () => (
                            <Ionicons name="albums-outline" size={18} color="pink" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="stack"
                    options={{
                        drawerLabel: 'Downloads',
                        title: 'Faça seu upload',
                        drawerIcon: () => (
                            <Ionicons name="download-outline" size={18} color="pink" />
                        ),
                    }}
                />
        
      </Drawer>
    </GestureHandlerRootView>
  );
}