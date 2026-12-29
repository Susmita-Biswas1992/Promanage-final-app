"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  fetchTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "@/store/slice/taskSlice";
import { fetchProjects } from "@/store/slice/projectSlice";
import { tableDB } from "@/lib/appwriteConfig";
import type { RootState, AppDispatch } from "@/store/store";
import type { CreateTaskDetails } from "@/types/interface/admin.interface";
import { taskSchema } from "@/service/validation/task.validation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TasksPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading } = useSelector((state: RootState) => state.task);
  const { projects } = useSelector((state: RootState) => state.project);
  const [users, setUsers] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CreateTaskDetails>({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      deadline: "",
      projectId: "",
      assignedTo: "",
    },
  });

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());

    const fetchUsers = async () => {
      try {
        const response = await tableDB.listRows({
          databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
          tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
        });
        setUsers(response.rows);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsers();
  }, [dispatch]);

  const onSubmit = async (data: CreateTaskDetails) => {
    const response = await dispatch(createTask(data));

    if (createTask.fulfilled.match(response)) {
      alert("Task Created Successfully");
      reset();
    } else {
      alert("Failed to create task");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 mb-6"
      >
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Task Title" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.$id} value={project.title}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.title && (
          <p className="text-red-500">{errors.title.message}</p>
        )}

        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Description" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.$id} value={project.description}>
                    {project.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.description && (
          <p className="text-red-500">{errors.description.message}</p>
        )}

        <select {...register("status")} className="border p-2 rounded">
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        {errors.status && (
          <p className="text-red-500">{errors.status.message}</p>
        )}

        <select {...register("priority")} className="border p-2 rounded">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {errors.priority && (
          <p className="text-red-500">{errors.priority.message}</p>
        )}

        <input
          type="date"
          {...register("deadline")}
          className="border p-2 rounded"
        />
        {errors.deadline && (
          <p className="text-red-500">{errors.deadline.message}</p>
        )}

        <select {...register("projectId")} className="border p-2 rounded">
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project.$id} value={project.$id}>
              {project.title}
            </option>
          ))}
        </select>
        {errors.projectId && (
          <p className="text-red-500">{errors.projectId.message}</p>
        )}

        <select {...register("assignedTo")} className="border p-2 rounded">
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user.$id} value={user.$id}>
              {user.name}
            </option>
          ))}
        </select>
        {errors.assignedTo && (
          <p className="text-red-500">{errors.assignedTo.message}</p>
        )}

        <button type="submit" className="bg-black text-white p-2 rounded">
          Create Task
        </button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.$id}>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell>
                  {projects.find((p) => p.$id === task.projectID)?.title ||
                    task.projectID}
                </TableCell>
                <TableCell>
                  {users.find((u) => u.$id === task.assignedTo)?.name ||
                    task.assignedTo}
                </TableCell>
                <TableCell>{task.priority}</TableCell>
                <TableCell>{task.deadline}</TableCell>
                <TableCell>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      dispatch(
                        updateTaskStatus({
                          taskId: task.$id,
                          status: e.target.value,
                        })
                      )
                    }
                    className="border p-1 rounded"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </TableCell>
                <TableCell>
                  <button
                    onClick={() => dispatch(deleteTask(task.$id))}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default TasksPage;