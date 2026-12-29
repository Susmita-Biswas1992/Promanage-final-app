import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ID } from "appwrite";
import { account, tableDB, storage } from "@/lib/appwriteConfig";
import { AuthUser } from "@/types/interface/team.interface";

const DB = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const USERS = process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!;
const BUCKET = process.env.NEXT_PUBLIC_BUCKET_ID!;

interface TeamMemberState {
  user: AuthUser | null;
  loading: boolean;
  message: string;
}

const initialState: TeamMemberState = { user: null, loading: false, message: "" };

const getRow = async (id: string) => {
  const row = await tableDB.getRow({ databaseId: DB, tableId: USERS, rowId: id });
  return row as unknown as AuthUser;
};

export const register = createAsyncThunk(
  "teamMember/register",
  async (
    data: { name: string; email: string; password: string; dateOfBirth: string },
    { rejectWithValue }
  ) => {
    try {
      const auth = await account.create({
        userId: ID.unique(),
        email: data.email,
        password: data.password,
        name: data.name,
      });
      await account.createEmailPasswordSession({
        email: data.email,
        password: data.password,
      });
      const row = await tableDB.createRow({
        databaseId: DB,
        tableId: USERS,
        rowId: auth.$id,
        data: {
          name: data.name,
          email: data.email,
          role: "team",
          teamID: "",
          dateOfBirth: data.dateOfBirth,
          photo: "",
        },
      });
      return row as unknown as AuthUser;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const login = createAsyncThunk(
  "teamMember/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      await account.createEmailPasswordSession(data);
      const auth = await account.get();
      return await getRow(auth.$id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMe = createAsyncThunk(
  "teamMember/me",
  async (_, { rejectWithValue }) => {
    try {
      const auth = await account.get();
      return await getRow(auth.$id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const logout = createAsyncThunk("teamMember/logout", async () => {
  await account.deleteSession({ sessionId: "current" });
});

export const forgotPassword = createAsyncThunk(
  "teamMember/forgot",
  async (email: string, { rejectWithValue }) => {
    try {
      await account.createRecovery({
        email,
        url: `${window.location.origin}/reset-password`,
      });
      return "Reset link sent to your email";
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const resetPassword = createAsyncThunk(
  "teamMember/reset",
  async (data: { userId: string; secret: string; password: string }, { rejectWithValue }) => {
    try {
      await account.updateRecovery(data);
      return "Password changed, now login";
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  "teamMember/update",
  async (
    data: { name: string; dateOfBirth: string },
    { getState, rejectWithValue }
  ) => {
    try {
      const me = (getState() as any).teamMember.user as AuthUser;
      const row = await tableDB.updateRow({
        databaseId: DB,
        tableId: USERS,
        rowId: me.$id,
        data,
      });
      return row as unknown as AuthUser;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const uploadPhoto = createAsyncThunk(
  "teamMember/photo",
  async (file: File, { getState, rejectWithValue }) => {
    try {
      const me = (getState() as any).teamMember.user as AuthUser;
      const uploaded = await storage.createFile({
        bucketId: BUCKET,
        fileId: ID.unique(),
        file,
      });
      await tableDB.updateRow({
        databaseId: DB,
        tableId: USERS,
        rowId: me.$id,
        data: { photo: uploaded.$id },
      });
      return uploaded.$id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const teamMemberSlice = createSlice({
  name: "teamMember",
  initialState,
  reducers: {
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = "Account created";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.message = action.payload;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.message = action.payload;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        state.message = "Profile saved";
      })
      .addCase(uploadPhoto.fulfilled, (state, action) => {
        if (state.user) state.user.photo = action.payload;
        state.message = "Picture updated";
      })
      .addMatcher(
        (action) =>
          action.type.startsWith("teamMember/") && action.type.endsWith("/rejected"),
        (state, action: any) => {
          state.loading = false;
          state.message = action.payload || "Something went wrong";
        }
      );
  },
});

export const { setMessage } = teamMemberSlice.actions;
export default teamMemberSlice.reducer;