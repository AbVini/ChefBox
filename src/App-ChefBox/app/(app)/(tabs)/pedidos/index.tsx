import { fontFamily } from "@/constants/Styles";
import { useChefMenuContext } from "@/contexts/MenuChefContext";
import { useRouter } from "expo-router";
import { Alert, Button, Text, View } from "react-native";

export default function ExamplePage() {
  const router = useRouter();
  const { fetchChefMenu,fetchReviews } = useChefMenuContext();

  const handleGoToCreateOrder = async () => {
    try {
      // Navega primeiro
      router.push("/criarPedido");
      
      // Depois busca os dados do chef
      fetchChefMenu("68102a37060482cb0f7257dd");
      fetchReviews("68102a37060482cb0f7257dd");
      
      console.log("Menu do chef carregado com sucesso!");
    } catch (error) {
      console.error("Erro ao carregar menu do chef:", error);
      Alert.alert("Erro", "Não foi possível carregar o menu do chef");
    }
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