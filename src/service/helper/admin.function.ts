import { tableDB } from "@/lib/appwriteConfig";
import {UserDetails, ProjectDetails, TaskDetails} from "@/types/interface/admin.interface";
import { ID, Query } from "appwrite";

export const getUsersFns = async (search="", role="all") => {
  try {
    const queries = [];
if (search) queries.push(Query.contains("name", search));
if (role !== "all") queries.push(Query.equal("role", role));
    const response = await tableDB.listRows<UserDetails>({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
      queries,
    });
    return {
      success: true,
      message: "Users fetched successfully",
      data: response.rows,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const changeRoleFns = async (userId: string, role: string) => {
  try {
    const response = await tableDB.updateRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
      rowId: userId,
      data: { role },
    });
    return {
      success: true,
      message: "Role updated successfully",
      data: response,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

export const deleteUserFns = async (userId: string) => {
  try {
    await tableDB.deleteRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
      rowId: userId,
    });
    return {
      success: true,
      message: "User deleted successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};



export const getProjectsFns = async () => {
  try {
    const response = await tableDB.listRows<ProjectDetails>({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_TABLE_ID!,
    });
    return {
      success: true,
      message: "Projects fetched successfully",
      data: response.rows,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to fetch projects",
    };
  }
};

export const createProjectFns = async (data: {
  title: string;
  description: string;
  status: string;
  deadline: string;
  assignedTo: string;
}) => {
  try {
    const response = await tableDB.createRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_TABLE_ID!,
      rowId: ID.unique(),
      data: data,
    });
    return {
      success: true,
      message: "Project created successfully",
      data: response,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to create project",
    };
  }
};

export const deleteProjectFns = async (projectId: string) => {
  try {
    await tableDB.deleteRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_TABLE_ID!,
      rowId: projectId,
    });
    return {
      success: true,
      message: "Project deleted successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to delete project",
    };
  }
};


export const updateProjectStatusFns = async (
  projectId: string,
  status: string
) => {
  try {
    const response = await tableDB.updateRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_TABLE_ID!,
      rowId: projectId,
      data: { status },
    });
    return { success: true, data: response };
  } catch (error) {
    return { success: false, message: "Failed to update project status" };
  }
};



export const getTasksFns = async () => {
  try {
    const response = await tableDB.listRows<TaskDetails>({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!,
    });
    // console.log("response in get tasks fns", response);
    return {
      success: true,
      message: "Tasks Fetched Successfully",
      data: response.rows,
    };
  } catch (error: any) {
    // console.log("error coming get tasks fns", error);
    return {
      success: false,
      message: error.message || "Failed to fetch tasks",
    };
  }
};

export const createTaskFns = async (data: {
  title: string;
  description: string;
  status: string;
  priority: string;
  deadline: string;
  projectId: string;
  assignedTo: string;
}) => {
  try {
    const response = await tableDB.createRow<TaskDetails>({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!,
      rowId: ID.unique(),
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        deadline: data.deadline,
        projectID: data.projectId,
        assignedTo: data.assignedTo,
      },
    });
    // console.log("response in create task fns", response);
    return {
      success: true,
      message: "Task Created Successfully",
      data: response,
    };
  } catch (error: any) {
    // console.log("error coming create task fns", error);
    return {
      success: false,
      message: error.message || "Failed to create task",
    };
  }
};

export const updateTaskStatusFns = async (taskId: string, status: string) => {
  try {
    const response = await tableDB.updateRow<TaskDetails>({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!,
      rowId: taskId,
      data: {
        status: status,
      },
    });
    // console.log("response in update task status fns", response);
    return {
      success: true,
      message: "Task Status Updated Successfully",
      data: response,
    };
  } catch (error: any) {
    // console.log("error coming update task status fns", error);
    return {
      success: false,
      message: error.message || "Failed to update task status",
    };
  }
};

export const deleteTaskFns = async (taskId: string) => {
  try {
    const response = await tableDB.deleteRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!,
      rowId: taskId,
    });
    // console.log("response in delete task fns", response);
    return {
      success: true,
      message: "Task Deleted Successfully",
      data: response,
    };
  } catch (error: any) {
    // console.log("error coming delete task fns", error);
    return {
      success: false,
      message: error.message || "Failed to delete task",
    };
  }
};