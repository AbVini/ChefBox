import { useSession } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

export default function PerfilLayout() {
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
        style={{
          marginTop: 10,
        }}
      >
        Sair do Perfil
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 24,
  },
});
