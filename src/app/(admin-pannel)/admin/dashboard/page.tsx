// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchProjects } from "@/store/slice/projectSlice";
// import { fetchTasks } from "@/store/slice/taskSlice";
// import { tableDB } from "@/lib/appwriteConfig";
// import type { RootState, AppDispatch } from "@/store/store";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";

// export default function AdminDashboardPage() {
//   const dispatch = useDispatch<AppDispatch>();
//   const { projects } = useSelector((state: RootState) => state.project);
//   const { tasks } = useSelector((state: RootState) => state.task);
//   const [users, setUsers] = useState<any[]>([]);

//   useEffect(() => {
//     dispatch(fetchProjects());
//     dispatch(fetchTasks());

//     const fetchUsers = async () => {
//       try {
//         const response = await tableDB.listRows({
//           databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
//           tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
//         });
//         setUsers(response.rows);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     fetchUsers();
//   }, [dispatch]);

//   const completedTasks = tasks.filter((t) => t.status === "completed").length;
//   const pendingTasks = tasks.filter((t) => t.status === "pending").length;
//   const inProgressTasks = tasks.filter(
//     (t) => t.status === "in-progress"
//   ).length;
//   const completedProjects = projects.filter(
//     (p) => p.status === "completed"
//   ).length;

//   const stats = [
//     { title: "Total Projects", value: projects.length },
//     { title: "Total Tasks", value: tasks.length },
//     { title: "Total Users", value: users.length },
//     { title: "Completed Projects", value: completedProjects },
//     { title: "Completed Tasks", value: completedTasks },
//     { title: "Pending Tasks", value: pendingTasks },
//     { title: "In Progress Tasks", value: inProgressTasks },
//   ];

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Admin Dashboard</h1>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {stats.map((item) => (
//           <Card key={item.title}>
//             <CardHeader>
//               <CardTitle className="text-sm text-gray-500">
//                 {item.title}
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-3xl font-bold">{item.value}</p>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
//         <h2 className="text-lg font-bold p-4">Recent Projects</h2>
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Title</TableHead>
//               <TableHead>Assigned To</TableHead>
//               <TableHead>Deadline</TableHead>
//               <TableHead>Status</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {projects.slice(0, 5).map((p) => (
//               <TableRow key={p.$id}>
//                 <TableCell className="font-medium">{p.title}</TableCell>
//                 <TableCell>
//                   {users.find((u) => u.$id === p.assignedTo)?.name ||
//                     p.assignedTo ||
//                     "-"}
//                 </TableCell>
//                 <TableCell>{p.deadline}</TableCell>
//                 <TableCell>
//                   <Badge>{p.status}</Badge>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>

//       <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
//         <h2 className="text-lg font-bold p-4">Recent Tasks</h2>
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Title</TableHead>
//               <TableHead>Priority</TableHead>
//               <TableHead>Deadline</TableHead>
//               <TableHead>Status</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {tasks.slice(0, 5).map((t) => (
//               <TableRow key={t.$id}>
//                 <TableCell className="font-medium">{t.title}</TableCell>
//                 <TableCell>
//                   <Badge variant="outline">{t.priority}</Badge>
//                 </TableCell>
//                 <TableCell>{t.deadline}</TableCell>
//                 <TableCell>
//                   <Badge>{t.status}</Badge>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchProjects } from "@/store/slice/projectSlice";
import { fetchTasks } from "@/store/slice/taskSlice";
import { tableDB } from "@/lib/appwriteConfig";
import type { RootState, AppDispatch } from "@/store/store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

const chartConfig = {
  completed: { label: "Completed", color: "#22c55e" },
  pending: { label: "Pending", color: "#f59e0b" },
  inProgress: { label: "In Progress", color: "#3b82f6" },
  total: { label: "Total", color: "#a855f7" },
  remaining: { label: "Remaining", color: "#ef4444" },
} satisfies ChartConfig;

export default function AdminDashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { projects } = useSelector((state: RootState) => state.project);
  const { tasks } = useSelector((state: RootState) => state.task);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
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

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "in-progress",
  ).length;
  const completedProjects = projects.filter(
    (p) => p.status === "completed",
  ).length;

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Total Tasks",
      value: tasks.length,
      color: "from-purple-500 to-pink-400",
    },
    {
      title: "Total Users",
      value: users.length,
      color: "from-orange-500 to-amber-400",
    },
    {
      title: "Completed Projects",
      value: completedProjects,
      color: "from-green-500 to-emerald-400",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      color: "from-teal-500 to-green-400",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      color: "from-red-500 to-rose-400",
    },
    {
      title: "In Progress Tasks",
      value: inProgressTasks,
      color: "from-indigo-500 to-violet-400",
    },
  ];

  const pieData = [
    { name: "completed", value: completedTasks, fill: "#22c55e" },
    { name: "pending", value: pendingTasks, fill: "#f59e0b" },
    { name: "inProgress", value: inProgressTasks, fill: "#3b82f6" },
  ].filter((d) => d.value > 0);

  const donutData = [
    { name: "completed", value: completedProjects, fill: "#22c55e" },
    {
      name: "remaining",
      value: projects.length - completedProjects,
      fill: "#ef4444",
    },
  ].filter((d) => d.value > 0);

  const barData = projects.map((p) => ({
    name: p.title,
    completed: tasks.filter(
      (t) => t.projectID === p.$id && t.status === "completed",
    ).length,
    total: tasks.filter((t) => t.projectID === p.$id).length,
  }));

  const lineData = Object.values(
    tasks.reduce((acc: any, t: any) => {
      const date = t.deadline || "No date";
      if (!acc[date]) acc[date] = { date, completed: 0, total: 0 };
      acc[date].total += 1;
      if (t.status === "completed") acc[date].completed += 1;
      return acc;
    }, {}),
  ).sort((a: any, b: any) => a.date.localeCompare(b.date));

  const completionPercent = projects.length
    ? Math.round((completedProjects / projects.length) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6 bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen"
    >
      <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card
              className={`bg-linear-to-br ${item.color} text-white border-0 shadow-lg`}
            >
              <CardHeader>
                <CardTitle className="text-sm text-white/90">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{item.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Task Status Distribution</CardTitle>
            <CardDescription>Pie chart</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-75 w-full">
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="name" />}
                />
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                />
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Project Completion</CardTitle>
            <CardDescription>
              Donut chart, {completionPercent}% completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-75 w-full">
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="name" />}
                />
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                />
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Completed Tasks by Project</CardTitle>
            <CardDescription>Bar chart</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-75 w-full">
              <BarChart data={barData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="completed"
                  fill="var(--color-completed)"
                  radius={6}
                />
                <Bar dataKey="total" fill="var(--color-total)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Project Progress Over Time</CardTitle>
            <CardDescription>Line chart</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-75 w-full">
              <LineChart data={lineData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="var(--color-completed)"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="var(--color-total)"
                  strokeWidth={3}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.slice(0, 5).map((p) => (
                <TableRow key={p.$id}>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>
                    {users.find((u) => u.$id === p.assignedTo)?.name ||
                      p.assignedTo ||
                      "-"}
                  </TableCell>
                  <TableCell>{p.deadline}</TableCell>
                  <TableCell>
                    <Badge>{p.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Recent Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.slice(0, 5).map((t) => (
                <TableRow key={t.$id}>
                  <TableCell className="font-medium">{t.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{t.priority}</Badge>
                  </TableCell>
                  <TableCell>{t.deadline}</TableCell>
                  <TableCell>
                    <Badge>{t.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  );
}
