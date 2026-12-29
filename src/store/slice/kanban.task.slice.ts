import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Task, TaskStatus, KanbanTaskDetail } from "@/types/interface/kanban.interface";
import { TaskState } from "@/types/interface/kanban.interface";


const initialState: TaskState = {
  list: [],
  selectedTask: null as KanbanTaskDetail| null,
};

const kanbanTaskSlice = createSlice({
  name: "kanbanTask",
  initialState,
  reducers: {
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.list = action.payload;
    },
    addTask: (state, action: PayloadAction<Task>) => {
      state.list.push(action.payload);
    },
    moveTask: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const task = state.list.find((t) => t.$id === action.payload.id);
      if (task) task.status = action.payload.status;
    },
    
//  taskdetails
setSelectedTask: (state, action) => {
  state.selectedTask = action.payload;
},
updateTask: (state, action) => {
  const i = state.list.findIndex((t) => t.$id === action.payload.$id);
  if (i !== -1) state.list[i] = action.payload;
  state.selectedTask = action.payload;
},
removeTask: (state, action) => {
  state.list = state.list.filter((t) => t.$id !== action.payload);
  state.selectedTask = null;
},

    
  },
});

export const { setTasks, addTask, moveTask,setSelectedTask, updateTask, removeTask } = kanbanTaskSlice.actions;

export default kanbanTaskSlice.reducer;