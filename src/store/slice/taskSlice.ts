import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTasksFns,
  createTaskFns,
  deleteTaskFns,
  updateTaskStatusFns,
} from "@/service/helper/admin.function";
import {
  TaskDetails,
  CreateTaskDetails,
} from "@/types/interface/admin.interface";

import { TaskState } from "@/types/interface/admin.interface";
const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk(
  "task/fetchTasks",
  async (_, { rejectWithValue }) => {
    const response = await getTasksFns();
    if (response.success) {
      return response.data;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const createTask = createAsyncThunk(
  "task/createTask",
  async (data: CreateTaskDetails, { rejectWithValue }) => {
    const response = await createTaskFns(data);
    if (response.success) {
      return response.data;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const updateTaskStatus = createAsyncThunk(
  "task/updateTaskStatus",
  async (
    data: { taskId: string; status: string },
    { rejectWithValue }
  ) => {
    const response = await updateTaskStatusFns(data.taskId, data.status);
    if (response.success) {
      return response.data;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

export const deleteTask = createAsyncThunk(
  "task/deleteTask",
  async (taskId: string, { rejectWithValue }) => {
    const response = await deleteTaskFns(taskId);
    if (response.success) {
      return taskId;
    } else {
      return rejectWithValue(response.message);
    }
  }
);

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload || [];
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        if (action.payload) {
          state.tasks.push(action.payload);
        }
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (task) => task.$id === action.payload?.$id
        );
        if (index !== -1 && action.payload) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(
          (task) => task.$id !== action.payload
        );
      });
  },
});

export default taskSlice.reducer;