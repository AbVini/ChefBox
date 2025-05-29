import { authService, LoginDto, RegisterDto } from "@/services/auth";
import { createContext, use, type PropsWithChildren } from "react";
import { useStorageState } from "../utils/useStorageState";

const AuthContext = createContext<{
  signIn: (dto: LoginDto) => Promise<boolean>;
  signUp: (dto: RegisterDto) => Promise<boolean>;
  signOut: () => void;
  session?: string | null;
}>({
  signIn: () => Promise.resolve(false),
  signUp: () => Promise.resolve(false),
  signOut: () => null,
  session: null,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[, session], setSession] = useStorageState("jwt");
  const signIn = async (dto: LoginDto) => {
    try {
      const result = await authService().login(dto);
      setSession(result.data.token);

      return true;
    } catch (err) {
      const e = err as {
        status: number;
        response: { data: { message: string } };
      };

      if (e.status === 400) {
        if (e.response.data.message === "invalid_user_type") {
          throw "Você não tem permissão para acessar este aplicativo.";
        } else {
          throw "E-mail ou senha inválidos.";
        }
      } else {
        throw "Não foi possível acessar.";
      }
    }
  };
  
  const signUp = async (dto: RegisterDto) => {
    try {
      const result = await authService().register(dto);
      setSession(result.data.token);

      return true;
    } catch (err) {
      const e = err as {
        status: number;
        response: { data: { message: string } };
      };

      if (e.status === 400) {
        throw "Dados inválidos. Verifique as informações inseridas.";
      } else if (e.status === 409) {
        throw "E-mail já está em uso.";
      } else {
        throw "Não foi possível criar a conta.";
      }
    }
  };  return (
    <AuthContext
      value={{
        signIn,
        signUp,
        signOut: () => {
          setSession(null);
        },
        session,
      }}
    >
      {children}
    </AuthContext>
  );
}
