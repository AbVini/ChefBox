import { Tabs } from "expo-router";

// Exemplo de ícone usando react-native-vector-icons ou @expo/vector-icons
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { colors } from "@/constants/Styles";
import { StatusBar } from "react-native";
import ChefBoxLogoImage from "@/components/ChefBoxLogoImage";
import { Image, ImageProps } from 'expo-image';


export default function TabLayout() {
    return (
        <>
            <StatusBar
                backgroundColor="transparent"
                barStyle="light-content"
                translucent={true}
            />
            <Tabs
                screenOptions={{
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: "#888",
                    tabBarStyle: {
                        backgroundColor: "#fff",
                    },
                    headerStyle: {
                        backgroundColor: colors.primary,
                        height: 110, 
                    }, headerShown: true,
                    headerTitleAlign: "center",
                    headerTitle: () => (
                        <Image
                            source={require('@/assets/logoChefBoxBranca.png')}
                            contentFit="contain"
                            style={{ width: 190, height: 90 }}
                        />
                    )

                }}
            >
                <Tabs.Screen
                    name="home"
                    options={{
                        title: "Início",
                        tabBarIcon: ({ color, focused }) => <TabBarIcon name={focused ? "home" : "home-outline"} color={color} />,
                    }}
                />
                <Tabs.Screen
                    name="pedidos"
                    options={{
                        title: "Pedidos",
                        tabBarIcon: ({ color, focused }) =>
                            <TabBarIcon name={focused ? "cart" : "cart-outline"} color={color} />,
                    }}
                />
                <Tabs.Screen
                    name="perfil"
                    options={{
                        title: "Perfil",
                        tabBarIcon: ({ color, focused }) =>
                            <TabBarIcon name={focused ? "account" : "account-outline"} color={color} />,
                    }}
                />
            </Tabs>
        </>

    );
}
type TabBarIconProps = {
    name: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
    color: string;
};

function TabBarIcon({ name, color }: TabBarIconProps) {
    return <MaterialCommunityIcons size={24} name={name} color={color} />;
}