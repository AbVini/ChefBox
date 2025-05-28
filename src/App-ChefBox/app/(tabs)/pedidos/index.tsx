import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";
import { fontFamily } from "@/constants/Styles";

export default function ExamplePage() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
      }}
    >
      <Text style={{ fontFamily: fontFamily.regular, fontSize: 20, fontWeight: "bold", marginBottom: 20 }}>
        Esta é a Página de Exemplo!
      </Text>
      <Button title="Voltar para a Página Inicial" onPress={() => router.push("/(tabs)/home")} />
      <Button title="ir para tela de pratos" onPress={() => router.push("/criarPedido/create")} />
      
    </View>
  );
}