import { fontFamily } from "@/constants/Styles";
import { useChefMenuContext } from "@/contexts/MenuChefContext";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ExamplePage() {
  const router = useRouter();
  const { fetchChefMenu, fetchReviews } = useChefMenuContext();

  const handleGoToCreateOrder = async () => {
      fetchChefMenu("68102a37060482cb0f7257dd");
      fetchReviews("68102a37060482cb0f7257dd");
      router.push("/criarPedido");
  };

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
      <Button title="ir para tela de pratos" onPress={handleGoToCreateOrder} />
    </View>
  );
}