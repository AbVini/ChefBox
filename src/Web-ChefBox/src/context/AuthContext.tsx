import {
  authService,
  LoginDto,
  RegisterDto,
  UpdateUserDto,
} from "@/lib/authService";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import * as jose from "jose";

type AuthContextType = {
  isAuth: boolean;
  jwt: string;
  user: UserAuthContext;
  login?: (dto: LoginDto) => Promise<void>;
  register?: (dto: RegisterDto) => Promise<void>;
  updateUser?: (dto: UpdateUserDto, id: string) => Promise<void>;
  logout?: () => void;
};

type UserAuthContext = {
  id: string;
  nome: string;
  email?: string;
  about?: string;
  address?: string;
};

const AuthContext = createContext<AuthContextType>({
  jwt: "",
  user: {
    id: "",
    nome: "",
  },
  isAuth: false,
});

export const useAuthContext = () => useContext(AuthContext);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const navigate = useNavigate();

  const [isAuth, setIsAuth] = useState(false);
  const [jwt, setJwt] = useState("");

  const [user, setUser] = useState<UserAuthContext>({
    id: "",
    nome: "",
    email: "",
    about: "",
    address: "",
  });

  const login = async (dto: LoginDto) => {
    try {
      const result = await authService().login(dto);
      updateToken(result.data.token);
      decodeAndUpdateUser(result.data.token);
      setIsAuth(true);

      navigate("/");
    } catch (err) {
      const e = err as {
        status: number;
        response: { data: { message: string } };
      };
      console.log(e);

      if (e.status == 400) {
        if (e.response.data.message == "invalid_user_type") {
          toast("Você não tem permissão para acessar esta aplicação.");
        } else {
          toast("Senha ou usuário inválidos.");
        }
      } else {
        toast("Não foi possível fazer login.");
      }
    }
  };

  const register = async (dto: RegisterDto) => {
    try {
      const result = await authService().register(dto);

      updateToken(result.data.token);
      setIsAuth(true);

      navigate("/");
    } catch (err) {
      const e = err as { status: number };

      if (e.status == 400) {
        toast("Dados inválidos para registro.");
      } else {
        toast("Não foi possível realizar o registro.");
      }
    }
  };

  const decodeAndUpdateUser = (token: string) => {
    const payload = jose.decodeJwt(token);
    setUser((prev) => ({
      ...prev,
      id: payload.id as string,
      nome: payload.unique_name as string,
      email: payload.email as string,
      address: payload.address as string,
      about: payload.about as string,
    }));
  };

  const updateToken = (token: string) => {
    localStorage.setItem("jwt", token);
    setJwt(token);
  };

  const updateUser = async (dto: UpdateUserDto) => {
    try {
      const result = await authService().updateUser(dto, user.id);
      updateToken(result.data.token);
      decodeAndUpdateUser(result.data.token);

      toast("Perfil atualizado com sucesso!");
    } catch (err) {
      const e = err as { status: number };

      if (e.status == 400) {
        toast("Dados inválidos para atualização.");
      } else {
        toast("Não foi possível atualizar o perfil.");
      }
    }
  };

  const logout = () => {
    setJwt("");
    localStorage.removeItem("jwt");
    setIsAuth(false);

    navigate("/login");
  };

  useEffect(() => {
    const storedJwt = localStorage.getItem("jwt");

    if (storedJwt) {
      setJwt(storedJwt);
      setIsAuth(true);
      decodeAndUpdateUser(storedJwt);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ jwt, isAuth, login, register, updateUser, logout, user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
