"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Query, ID } from "appwrite";
import { X, Trash2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { account, tableDB } from "@/lib/appwriteConfig";
import { setSelectedTask, updateTask, removeTask } from "@/store/slice/kanban.task.slice";

const DB = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const TASKS = process.env.NEXT_PUBLIC_APPWRITE_TASKS_TABLE_ID!;
const COMMENTS = process.env.NEXT_PUBLIC_APPWRITE_COMMENT_ID!;

export default function TaskDetails() {
  const dispatch = useDispatch();
  const task = useSelector((state: any) => state.kanbanTask.selectedTask);
  const user = useSelector((state: any) => state.auth.user);
  const [comments, setComments] = useState<any[]>([]);
  const [text, setText] = useState("");

  const canEdit = user?.role === "admin" || user?.role === "manager";
  const canDelete = user?.role === "admin";
  const close = () => dispatch(setSelectedTask(null));

  useEffect(() => {
    if (!task) return;
    tableDB.listRows({ databaseId: DB, tableId: COMMENTS,
      queries: [Query.equal("taskID", task.$id), Query.orderAsc("$createdAt")] })
      .then((res) => setComments(res.rows));
  }, [task?.$id]);

  if (!task) return null;

  const save = async (data: Record<string, string>) => {
    dispatch(updateTask({ ...task, ...data }));
    await tableDB.updateRow({ databaseId: DB, tableId: TASKS, rowId: task.$id, data });
  };

 const addComment = async () => {
  if (!text.trim()) return;
  const me = await account.get();
  const row = await tableDB.createRow({
    databaseId: DB, tableId: COMMENTS, rowId: ID.unique(),
    data: { taskID: task.$id, authorName: me.name, text: text.trim() },
  });
  setComments([...comments, row]);
  setText("");
};

  const handleDelete = async () => {
    await tableDB.deleteRow({ databaseId: DB, tableId: TASKS, rowId: task.$id });
    dispatch(removeTask(task.$id));
    close();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-50" onClick={close} />
      <aside className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-background z-50 shadow-xl overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold">{task.title}</h2>
          <Button variant="ghost" size="icon" onClick={close}><X className="h-5 w-5" /></Button>
        </div>
        <p className="text-sm text-muted-foreground mt-3">{task.description || "No description"}</p>
        <Separator className="my-5" />

        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Assigned to</span>
            <span className="font-medium">{task.assignedTo || "Unassigned"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Status</span>
            <Select value={task.status} onValueChange={(v) => save({ status: v })}>
              <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Priority</span>
            {canEdit ? (
              <Select value={task.priority} onValueChange={(v) => save({ priority: v })}>
                <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            ) : <Badge variant="secondary">{task.priority}</Badge>}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Deadline</span>
            {canEdit ? (
              <Input type="date" className="w-[160px]" value={task.deadline ?? ""}
                onChange={(e) => save({ deadline: e.target.value })} />
            ) : <span className="font-medium">{task.deadline || "No deadline"}</span>}
          </div>
        </div>

        <Separator className="my-5" />
        <h3 className="font-semibold mb-3">Comments</h3>
        <div className="space-y-3">
          {comments.map((c) => (
            <div key={c.$id} className="rounded-lg bg-muted/60 p-3 text-sm">
              <p className="font-medium">{c.authorName}</p>
              <p className="text-muted-foreground">{c.text}</p>
            </div>
          ))}
          {!comments.length && <p className="text-sm text-muted-foreground">No comments yet</p>}
        </div>
        <div className="flex gap-2 mt-4">
          <Input value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addComment()} placeholder="Write a comment..." />
          <Button size="icon" onClick={addComment}><Send className="h-4 w-4" /></Button>
        </div>

        {canDelete && (
          <Button variant="destructive" className="w-full mt-8" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" /> Delete Task
          </Button>
        )}
      </aside>
    </>
  );
}