<<<<<<< HEAD:src/App-ChefBox/app/(tabs)/pedidos/_layout.tsx
import { Stack } from "expo-router";
=======
import { fontFamily } from "@/constants/Styles";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ExamplePage() {
  const router = useRouter();
>>>>>>> ddcdb9fd3dac2b77ce4dddedb84376670555af15:src/App-ChefBox/app/(app)/(tabs)/pedidos/_layout.tsx

export default function PedidosLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: true }}
      />
    </Stack>
  );
}
