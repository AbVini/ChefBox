import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";
import { useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";


const BOTTOM_APPBAR_HEIGHT = 80;
const MEDIUM_FAB_HEIGHT = 56;

export default function Index() {
  const router = useRouter();
  const { bottom } = useSafeAreaInsets();
  const theme = useTheme();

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
      <Button title="Ir para a Página de Exemplo" onPress={() => router.push("/(tabs)/pedidos")} />
    </View>
  );
}