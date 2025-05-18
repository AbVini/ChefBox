import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';

export default function PerfilLayout() {
    const handlePress = () => {
        Alert.alert('Bem-vindo ao ChefBox!', 'Esta é uma página de exemplo.');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil do Usuário</Text>
            <Text style={styles.subtitle}>Bem-vindo ao seu perfil!</Text>
            <Button title="Mostrar Alerta" onPress={handlePress} />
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
    },
});