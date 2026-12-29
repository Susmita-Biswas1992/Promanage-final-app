import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slice/auth.slice";
import taskReducer from "./slice/taskSlice"
import projectReducer from "./slice/projectSlice";
import userReducer from "./slice/user.slice";
import kanbanTaskReducer from "./slice/kanban.task.slice"
import teamReducer from "./slice/team.slice"
import teamMemberReducer from "./slice/team.auth.slice"

const store = configureStore({
  reducer: {
    auth: authReducer,
    task:taskReducer,
    project: projectReducer,
    user:userReducer,
    kanbanTask:kanbanTaskReducer,
    team:teamReducer,
    teamMember:teamMemberReducer,
  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;