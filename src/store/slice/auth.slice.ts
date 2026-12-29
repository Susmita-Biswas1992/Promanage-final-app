import { loginUserFns, registerUserFns } from "@/service/helper/auth.function";
import {
  AuthResponse,
  AuthState,
  LoginPayload,
  RegisterPayload,
} from "@/types/interface/auth.interface";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCookie } from "cookies-next";

const initialState: AuthState = {
  isLoading: false,
  isError: null,
  authMode: "login",
  authDialog: false,
  showLoginPassword: false,
  showRegisterPassword: false,
  showConfirmPassword: false,
  role: getCookie("role") ?? null,
  token: getCookie("token") ?? null,
  user: getCookie("userDetails") ? JSON.parse(getCookie("userDetails") as string) : null,
};

export const registerThunk = createAsyncThunk<AuthResponse, RegisterPayload, {rejectValue:AuthResponse}>(
  "auth/register",
  async (data: RegisterPayload, {rejectWithValue}) => {
    try {
      const response = await registerUserFns(data);
      return response as AuthResponse;
    } catch (error:any) {
      return rejectWithValue({success:false, message:error.message});
    }
  },
);

export const loginThunk = createAsyncThunk<AuthResponse, LoginPayload,{rejectValue:AuthResponse}>(
  "auth/login",
  async (data: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await loginUserFns(data);
      return response as AuthResponse;
    } catch (error:any) {
      return rejectWithValue({success:false, message:error.message});
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openAuthDialog: (state) => {
      state.authDialog = true;
    },
    closeAuthDialog: (state) => {
      state.authDialog = false;
      state.showLoginPassword = false;
      state.showRegisterPassword = false;
      state.showConfirmPassword = false;
    },
    changeAuthMode: (state, action: PayloadAction<"login" | "register">) => {
      state.authMode = action.payload;
      state.showLoginPassword = false;
      state.showRegisterPassword = false;
      state.showConfirmPassword = false;
    },
    toggleLoginPassword: (state) => {
      state.showLoginPassword = !state.showLoginPassword;
    },
    toggleRegisterPassword: (state) => {
      state.showRegisterPassword = !state.showRegisterPassword;
    },
    toggleConfirmPassword: (state) => {
      state.showConfirmPassword = !state.showConfirmPassword;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;
        state.authMode = "login";
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })
      .addCase(loginThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        // console.log("login fullfiled: ", action.payload);
        state.isLoading = false;
        state.isError = null;
        state.role = action.payload?.data?.role??null;
        state.token = "true";
        state.user = action.payload?.data??null;
        state.authMode = "login";
        state.authDialog = false;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      });
  },
});

export const {
  openAuthDialog,
  closeAuthDialog,
  changeAuthMode,
  toggleLoginPassword,
  toggleRegisterPassword,
  toggleConfirmPassword,
} = authSlice.actions;

export default authSlice.reducer;
