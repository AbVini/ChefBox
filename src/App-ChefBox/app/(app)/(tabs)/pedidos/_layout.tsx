import { fontFamily } from "@/constants/Styles";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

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
      <Text
        style={{
          fontFamily: fontFamily.regular,
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Esta é a Página de Exemplo!
      </Text>
      <Button
        title="Voltar para a Página Inicial"
        onPress={() => router.push("/(tabs)/home")}
      />
    </View>
  );
}
