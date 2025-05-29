import api from "./api";

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  about?: string;
  address?: string;
}

export interface UpdateUserDto {
  name: string;
  email: string;
  about?: string;
  address?: string;
}

export interface LoginResult {
  token: string;
}

export const authService = () => ({
  login: (dto: LoginDto) => {
    return api.post<LoginResult>("/auth/login", dto);
  },
  register: (dto: RegisterDto) => {
    return api.post<LoginResult>("/user/chef", dto);
  },
  updateUser: (dto: UpdateUserDto, id: string) => {
    return api.put(`/user/${id}`, dto);
  },
});
