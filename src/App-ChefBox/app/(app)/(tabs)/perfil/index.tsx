import { useSession } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

export default function PerfilScreen() {
    const { signOut } = useSession();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil do Usuário</Text>
            <Text style={styles.subtitle}>Bem-vindo ao seu perfil!</Text>
            
            <Button
                onPress={() => {
                    signOut();
                    router.replace("/");
                }}
                mode="outlined"
                style={styles.button}
            >
                Sair do Perfil
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 24,
        color: '#666',
    },
    button: {
        marginTop: 20,
    },
});
