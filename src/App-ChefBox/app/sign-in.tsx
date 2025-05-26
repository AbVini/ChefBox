import { Text, View } from "react-native";

import { colors } from "@/constants/Styles";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Button, TextInput } from "react-native-paper";
import { useSession } from "../contexts/AuthContext";

export default function SignIn() {
  const { signIn } = useSession();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = () => {
    signIn();
    router.replace("/");
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        gap: 12,
        width: "100%",
        padding: 32,
        backgroundColor: "#fff",
      }}
    >
      <Image
        source={require("@/assets/logo-black.png")}
        contentFit="contain"
        style={{ width: 190, height: 90, alignSelf: "center" }}
      />

      <View>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "500",
            marginBottom: 8,
          }}
        >
          Acessar
        </Text>
      </View>

      <Controller
        control={control}
        rules={{
          required: true,
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="E-mail"
            mode="outlined"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
        name="email"
      />
      {errors.email && <Text>This is required.</Text>}

      <Controller
        control={control}
        rules={{
          maxLength: 100,
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Senha"
            mode="outlined"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            secureTextEntry={true}
          />
        )}
        name="password"
      />

      {errors.password && <Text>This is required.</Text>}

      <Button
        onPress={handleSubmit(onSubmit)}
        mode="contained"
        buttonColor={colors.primary}
        style={{
          marginTop: 10,
        }}
      >
        Entrar
      </Button>
    </View>
  );
}
