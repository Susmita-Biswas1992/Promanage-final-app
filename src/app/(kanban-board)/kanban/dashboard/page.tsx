"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Query } from "appwrite";
import { setTasks, moveTask, setSelectedTask } from "@/store/slice/kanban.task.slice";
import { Task, RootState } from "@/types/interface/kanban.interface";
import TaskCard from "@/layouts/kanban-board/TaskCard";
import TaskDetails from "@/layouts/kanban-board/TaskDetails";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { account, tableDB } from "@/lib/appwriteConfig";

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const TASK_TABLE_ID = process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!;

const columns = [
  { title: "To Do", status: "pending", color: "border-t-4 border-t-blue-500" },
  { title: "In Progress", status: "in-progress", color: "border-t-4 border-t-yellow-500" },
  { title: "In Review", status: "in-review", color: "border-t-4 border-t-purple-500" },
  { title: "Completed", status: "completed", color: "border-t-4 border-t-green-500" },
];

export default function KanbanDashboard() {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.kanbanTask.list);

  useEffect(() => {
    const fetchTasks = async () => {
      const user = await account.get();
      const role = user.prefs?.role || user.labels?.[0];

      let queries: string[] = [];
      if (role === "team") {
        queries = [Query.equal("assignedTo", user.$id)];
      }

      const res = await tableDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASK_TABLE_ID,
        queries,
      });
      dispatch(setTasks(res.rows as unknown as Task[]));
    };

    fetchTasks();
  }, []);

  const onDrop = async (e: React.DragEvent<HTMLDivElement>, status: string) => {
    const id = e.dataTransfer.getData("taskId");
    dispatch(moveTask({ id, status }));
    await tableDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: TASK_TABLE_ID,
      rowId: id,
      data: { status },
    });
  };

  return (
    <>
      <div className="grid grid-cols-4 gap-4 p-5">
        {columns.map((col) => {
          const columnTasks = tasks.filter((task: Task) => task.status === col.status);

          return (
            <Card
              key={col.status}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, col.status)}
              className={`min-h-125 bg-gray-50 ${col.color}`}
            >
              <CardHeader className="p-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  {col.title}
                  <Badge variant="secondary">{columnTasks.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-3 pt-0">
                {columnTasks.map((task: Task) => (
                  <TaskCard
                    key={task.$id}
                    task={task}
                    onClick={() => dispatch(setSelectedTask(task))}
                  />
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <TaskDetails />
    </>
  );
}