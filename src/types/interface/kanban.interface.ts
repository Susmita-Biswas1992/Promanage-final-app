export interface Task {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  deadline: string;
  projectID: string;
  assignedTo?: string;
}

export interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
}

export interface RootState{
    kanbanTask:{
        list:Task[],
    };
}


export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface KanbanTaskDetail {
  $id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeName: string;
  dueDate: string;
}


export interface TaskState{
    list: Task[],
    selectedTask: KanbanTaskDetail|null,
}