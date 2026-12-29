import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getUsersFns,
  changeRoleFns,
  deleteUserFns,
} from "@/service/helper/admin.function";
import type { UserDetails } from "@/types/interface/admin.interface";

interface UserState {
  users: UserDetails[];
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk(
  "user/fetchUsers",
  async ({ search = "", role = "all" }: { search?: string; role?: string }) => {
    const result = await getUsersFns(search, role);
    if (!result.success) throw new Error("Failed to fetch users");
    return result.data as UserDetails[];
  }
);

export const changeUserRole = createAsyncThunk(
  "user/changeUserRole",
  async ({ userId, role }: { userId: string; role: string }) => {
    await changeRoleFns(userId, role);
    return { userId, role };
  }
);

export const deleteUserById = createAsyncThunk(
  "user/deleteUserById",
  async (userId: string) => {
    await deleteUserFns(userId);
    return userId;
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(changeUserRole.fulfilled, (state, action) => {
        const user = state.users.find((u) => u.$id === action.payload.userId);
        if (user) user.role = action.payload.role;
      })
      .addCase(deleteUserById.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.$id !== action.payload);
      });
  },
});

export default userSlice.reducer;