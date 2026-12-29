import { Models } from "appwrite";

export interface UserDetails extends Models.Row {
  name: string;
  email: string;
  phone: string;
  role: string;
}

export interface ProjectDetails extends Models.Row {
  title: string;
  description: string;
  status: string;
  deadline: string;
  assignedTo: string;
}

export interface CreateProjectDetails {
  title: string;
  description: string;
  status: string;
  deadline: string;
  assignedTo: string;
}

export interface ProjectState {
  projects: ProjectDetails[];
  loading: boolean;
  error: string | null;
}

export interface TaskDetails extends Models.Row {
  title: string;
  description: string;
  status: string;
  priority: string;
  deadline: string;
  projectID: string;
  assignedTo: string;
}

export interface CreateTaskDetails {
  title: string;
  description: string;
  status: string;
  priority: string;
  deadline: string;
  projectId: string;
  assignedTo: string;
}

export interface TaskState {
  tasks: TaskDetails[];
  loading: boolean;
  error: string | null;
}

export interface TeamUser extends Models.Row {
  name: string;
  email: string;
  role: string;
  teamID:string;
}


export interface Team {
  $id: string;
  name: string;
  managerID?: string;
  projectID?: string;
  description?: string;

}

