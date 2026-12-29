"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskCardProps } from "@/types/interface/kanban.interface";

export default function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      draggable
      onDragStart={(e: any) => e.dataTransfer.setData("taskId", task.$id)}
      onClick={() => onClick(task)}
    >
      <Card className="cursor-pointer border-none bg-linear-to-br from-pink-50 to-blue-50 shadow-sm">
        <CardHeader className="p-3 pb-1">
          <CardTitle className="text-sm">{task.title}</CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-1">
          <p className="text-sm text-gray-500">{task.description}</p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">{task.priority}</Badge>
            <Badge variant="outline">{task.deadline}</Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}