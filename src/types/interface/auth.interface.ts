import { CookieValueTypes } from "cookies-next";

export interface User{
  $id: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  role: string|null;
}
export interface AuthState {
  isLoading: boolean;
  isError: string | null;
  authMode: "login" | "register";
  authDialog: boolean;
  showLoginPassword: boolean;
  showRegisterPassword: boolean;
  showConfirmPassword: boolean;
  role: string | Promise<CookieValueTypes> |null;
  token: string |Promise<CookieValueTypes> | null;
  user: User | null;

}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  name: string;
  phone: string;
  confirmPassword: string;
}



export interface AuthResponse {
  success:boolean,
  message:string,
  data?: User,
}