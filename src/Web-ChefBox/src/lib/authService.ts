import api from "./api";

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResult {
  token: string;
}

export const authService = () => ({
  login: (dto: LoginDto) => {
    return api.post<LoginResult>("/auth/login", dto);
  },
});
