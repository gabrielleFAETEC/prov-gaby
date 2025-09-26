import { Ionicons } from '@expo/vector-icons'
import { Tabs, useNavigation } from 'expo-router'

export default function Layout(props: any) {
    const nav: any = useNavigation()

    function icone(nome: any) {
        return (props: any) => (
            <Ionicons name={nome} size={18} color={props.focused ? "#FF8dA1" : '#FFCBDB'} />
        )
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Imagens', 
                    tabBarIcon: icone('home-outline',)
                }}
            />
            <Tabs.Screen
                name="cursos"
                options={{
                    title: 'Videos',
                    tabBarIcon: icone('play-outline'),
                }}
            />
            <Tabs.Screen
                name="config"
                options={{
                    title: 'Configurações',
                    tabBarIcon: icone('settings-outline'),
                }}
            />
            <Tabs.Screen
                name="op"
                options={{
                    title: 'Opções',
                    tabBarIcon: icone('menu'),
                }}
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault()
                        nav?.openDrawer()
                    },
                }}
            />
        </Tabs>
    )
}