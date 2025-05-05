import { authService, LoginDto } from "@/lib/authService";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

type AuthContextType = {
  isAuth: boolean;
  jwt: string;
  userId: string;
  login?: (dto: LoginDto) => Promise<void>;
  logout?: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuth: false,
  jwt: "",
  userId: "",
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
  const [userId] = useState("67e44f09505fdc8595ba1631");

  const login = async (dto: LoginDto) => {
    try {
      const result = await authService().login(dto);

      setJwt(result.data.token);
      sessionStorage.setItem("jwt", result.data.token);
      setIsAuth(true);

      navigate("/");
    } catch (err) {
      const e = err as { status: number };

      if (e.status == 400) {
        toast("Senha ou usuário inválidos.");
      } else {
        toast("Não foi possível fazer login.");
      }
    }
  };

  const logout = () => {
    setJwt("");
    sessionStorage.removeItem("jwt");
    setIsAuth(false)

    navigate("/login");
  };

  useEffect(() => {
    const storedJwt = sessionStorage.getItem("jwt");
    if (storedJwt) {
      setJwt(storedJwt);
      setIsAuth(true);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ jwt, isAuth, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
