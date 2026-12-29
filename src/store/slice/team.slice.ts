import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ID } from "appwrite";
import { tableDB } from "@/lib/appwriteConfig";
import { Team, TeamUser } from "@/types/interface/admin.interface";

const DB = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const USERS = process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!;
const TEAMS = process.env.NEXT_PUBLIC_APPWRITE_TEAMS_TABLE_ID!;

interface TeamState {
  users: TeamUser[];
  teams: Team[];
  loading: boolean;
  message: string;
}

const initialState: TeamState = {
  users: [],
  teams: [],
  loading: false,
  message: "",
};

export const fetchTeamData = createAsyncThunk(
  "team/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const users = await tableDB.listRows({ databaseId: DB, tableId: USERS });
      const teams = await tableDB.listRows({ databaseId: DB, tableId: TEAMS });
      return {
        users: users.rows as unknown as TeamUser[],
        teams: teams.rows as unknown as Team[],
      };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createTeam = createAsyncThunk(
  "team/create",
  async ({ name, managerId, description }: { name: string; managerId: string; description:string }, { dispatch }) => {
    await tableDB.createRow({
      databaseId: DB,
      tableId: TEAMS,
      rowId: ID.unique(),
      data: { name, managerID:managerId,description, projectID:""},
    });
    await tableDB.updateRow({
      databaseId: DB,
      tableId: USERS,
      rowId: managerId,
      data: { role: "manager" },
    });
    dispatch(fetchTeamData());
    return "Team created";
  }
);

export const saveTeamUser = createAsyncThunk(
  "team/saveUser",
  async (user: TeamUser, { rejectWithValue }) => {
    try {
      await tableDB.updateRow({
        databaseId: DB,
        tableId: USERS,
        rowId: user.$id,
        data: { role: user.role, teamID: user.teamID || "" },
      });
      return `${user.name} saved`;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const teamSlice = createSlice({
  name: "team",
  initialState,
  reducers: {
    updateLocalUser: (
      state,
      action: PayloadAction<{ id: string; key: "role" | "teamID"; value: string }>
    ) => {
      const user = state.users.find((u) => u.$id === action.payload.id);
      if (user) user[action.payload.key] = action.payload.value;
    },
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeamData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTeamData.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.teams = action.payload.teams;
      })
      .addCase(createTeam.fulfilled, (state, action) => {
        state.message = action.payload;
      })
      .addCase(saveTeamUser.fulfilled, (state, action) => {
        state.message = action.payload;
      });
  },
});

export const { updateLocalUser, setMessage } = teamSlice.actions;
export default teamSlice.reducer;