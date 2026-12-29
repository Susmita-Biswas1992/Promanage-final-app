// 

"use client";
import { useEffect, useState } from "react";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, createProject, deleteProject, updateProjectStatus } from "@/store/slice/projectSlice";
import { createProjectSchema } from "@/service/validation/project.validation";
import type { CreateProjectDetails, TeamUser } from "@/types/interface/admin.interface";
import type { AppDispatch, RootState } from "@/store/store";
import { tableDB } from "@/lib/appwriteConfig";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ProjectsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading } = useSelector((s: RootState) => s.project);
  const [users, setUsers] = useState<TeamUser[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CreateProjectDetails>({
    resolver: yupResolver(createProjectSchema),
    defaultValues: {
  title: "",
  description: "",
  assignedTo: "",
  deadline: "",
  status: "pending",
},
  });

  useEffect(() => {
    dispatch(fetchProjects());

    const fetchUsers = async () => {
      try {
        const response = await tableDB.listRows<TeamUser>({
          databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
          tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
        });
        setUsers(response.rows);
      } catch (error: any) {
        console.log(error.message);
      }
    };

    fetchUsers();
  }, [dispatch]);

 const onSubmit = async (data: CreateProjectDetails, e:any) => {
  await dispatch(createProject(data));
  reset({
    title: "",
    description: "",
    assignedTo: "",
    deadline: "",
    status: "pending",
  });
  e.target.reset();
};



  return (
    <div className="p-6 space-y-6">
      <div className="max-w-xl mx-auto bg-white border rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold mb-5 text-center">Create Project</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input placeholder="Project name" {...register("title")} />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>
          <div>
            <Input placeholder="Description" {...register("description")} />
            {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
          </div>
          <div>
            <Controller
              control={control}
              name="assignedTo"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Assigned to" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((u) => (
                      <SelectItem key={u.$id} value={u.$id}>
                        {u.name} ({u.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.assignedTo && <p className="text-red-500 text-sm">{errors.assignedTo.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input type="date" {...register("deadline")} />
              {errors.deadline && <p className="text-red-500 text-sm">{errors.deadline.message}</p>}
            </div>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <Button type="submit" className="w-full">
            Create
          </Button>
        </form>
      </div>

      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="p-4">Title</TableHead>
              <TableHead className="p-4">Description</TableHead>
              <TableHead className="p-4">Assigned To</TableHead>
              <TableHead className="p-4">Deadline</TableHead>
              <TableHead className="p-4">Status</TableHead>
              <TableHead className="p-4">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((p) => (
              <TableRow key={p.$id}>
                <TableCell className="p-4 font-medium">{p.title}</TableCell>
                <TableCell className="p-4 text-gray-500">{p.description}</TableCell>
                <TableCell className="p-4">{users.find((u) => u.$id === p.assignedTo)?.name || p.assignedTo || "-"}</TableCell>
                <TableCell className="p-4">{p.deadline}</TableCell>
                <TableCell className="p-4">
                  <Select
                    value={p.status}
                    onValueChange={(value) => dispatch(updateProjectStatus({ projectId: p.$id, status: value as typeof p.status }))}
                  >
                    <SelectTrigger className="w-35">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="p-4">
                  <Button variant="ghost" className="text-red-500" onClick={() => dispatch(deleteProject(p.$id))}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}