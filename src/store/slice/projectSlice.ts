import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProjectsFns,
  createProjectFns,
  deleteProjectFns,
  updateProjectStatusFns,
} from "@/service/helper/admin.function";
import type {
  ProjectDetails,
  CreateProjectDetails,
  ProjectState,
} from "@/types/interface/admin.interface";

export const fetchProjects = createAsyncThunk(
  "project/fetchProjects",
  async (_, { rejectWithValue }) => {
    const response = await getProjectsFns();
    if (response.success) {
      return response.data as unknown as ProjectDetails[];
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const createProject = createAsyncThunk(
  "project/createProject",
  async (data: CreateProjectDetails, { rejectWithValue }) => {
    const response = await createProjectFns(data);
    if (response.success) {
      return response.data as unknown as ProjectDetails;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const updateProjectStatus = createAsyncThunk(
  "project/updateProjectStatus",
  async (data: { projectId: string; status: string }, { rejectWithValue }) => {
    const response = await updateProjectStatusFns(data.projectId, data.status);
    if (response.success) {
      return response.data as unknown as ProjectDetails;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const deleteProject = createAsyncThunk(
  "project/deleteProject",
  async (projectId: string, { rejectWithValue }) => {
    const response = await deleteProjectFns(projectId);
    if (response.success) {
      return projectId;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

const initialState: ProjectState = {
  projects: [],
  loading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload || [];
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        if (action.payload) {
          state.projects.push(action.payload);
        }
      })
      .addCase(updateProjectStatus.fulfilled, (state, action) => {
        const index = state.projects.findIndex(
          (project) => project.$id === action.payload?.$id
        );
        if (index !== -1 && action.payload) {
          state.projects[index] = action.payload;
        }
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(
          (project) => project.$id !== action.payload
        );
      });
  },
});

export default projectSlice.reducer;