import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 20 }}>
        Bem-vindo à Página Inicial!
      </Text>
      <Button title="Ir para a Página de Exemplo" onPress={() => router.push("/example-page")} />
    </View>
  );
}