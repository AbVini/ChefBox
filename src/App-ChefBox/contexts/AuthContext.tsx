import { authService, LoginDto } from "@/services/auth";
import { createContext, use, useState, type PropsWithChildren } from "react";
import { useStorageState } from "../utils/useStorageState";

const AuthContext = createContext<{
  signIn: (dto: LoginDto) => Promise<boolean>;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: () => Promise.resolve(false),
  signOut: () => null,
  session: null,
  isLoading: false,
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
  const [[isStorageLoading, session], setSession] = useStorageState("jwt");
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (dto: LoginDto) => {
    setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthContext
      value={{
        signIn,
        signOut: () => {
          setSession(null);
        },
        session,
        isLoading: isLoading || isStorageLoading,
      }}
    >
      {children}
    </AuthContext>
  );
}
