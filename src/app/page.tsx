"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  SquareKanban,
  LayoutDashboard,
  Users,
  CheckCircle2,
  FolderKanban,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AuthDialog from "@/components/AuthDialog";
import DarkLightMode from "@/components/DarkLightMode";
import { useAppDispatch } from "@/hooks/useRedux";
import { openAuthDialog } from "@/store/slice/auth.slice";



const tabs = [
  {
    name: "Kanban",
    title: "Kanban Board",
    text: "Drag tasks across To Do, In Progress and Done. See your whole project in one look.",
  },
  {
    name: "Projects",
    title: "Project Management",
    text: "Create projects, add members and track progress from start to finish.",
  },
  {
    name: "Teams",
    title: "Team Collaboration",
    text: "Admin, manager and team members work together in one place.",
  },
];

const columns = [
  { name: "To Do", tasks: ["Design login page", "Create database"] },
  { name: "In Progress", tasks: ["Kanban board", "Task assign"] },
  { name: "Done", tasks: ["Project setup", "Navbar"] },
];

const features = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    text: "All projects and tasks in one dashboard.",
    color: "bg-violet-600",
  },
  {
    icon: Users,
    title: "Teams",
    text: "Admin, manager and member roles.",
    color: "bg-blue-600",
  },
  {
    icon: CheckCircle2,
    title: "Tasks",
    text: "Priority, status and due date.",
    color: "bg-green-600",
  },
  {
    icon: FolderKanban,
    title: "Projects",
    text: "Create and manage many projects.",
    color: "bg-orange-500",
  },
];

export default function HomePage() {
  const dispatch = useAppDispatch();
  const [active, setActive] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
              <SquareKanban size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold leading-none">ProManage</span>
              <span className="text-[9px] text-muted-foreground">
                Project Management & Team Collaboration Platform
              </span>
            </div>
          </Link>
          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
            <Link href="#features" className="hover:text-orange-500 transition-colors dark:hover:text-foreground">
              Features
            </Link>
            <Link href="#kanban" className=" transition-colors hover:text-fuchsia-500 dark:hover:text-foreground">
              Kanban
            </Link>
            <Link href="#teams" className="transition-colors hover:text-cyan-300 dark:hover:text-foreground">
              Teams
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <DarkLightMode />
            <Button variant="ghost" onClick={() => dispatch(openAuthDialog())}>
              Log in
            </Button>
            <Button
              className="rounded-full"
              onClick={() => dispatch(openAuthDialog())}
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
            Where your teams plan, build and review software
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            ProManage helps your team plan, track and finish work faster, all in
            one simple platform.
          </p>
          <div className="mt-8 flex gap-3">
            <Button
              size="lg"
              className="rounded-full"
              onClick={() => dispatch(openAuthDialog())}
            >
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="rounded-full">
              View Features
            </Button>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="mb-6 text-4xl font-semibold tracking-tight">
          <span className="text-foreground">Built</span>{" "}
          <span className="text-blue-600">for</span>{" "}
          <span className="text-foreground">how</span>{" "}
          <span className="text-pink-600">teams</span>{" "}
          <span className="text-foreground">actually</span>{" "}
          <span className="text-violet-600">collaborate</span>
        </h2>
       
        <Card className="border-none bg-black text-white">
  <CardContent className="p-10">
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-6xl font-bold leading-tight"
    > 
    ProManage The best place to build with
    <br />
      <span className="text-gray-400">Start, steer, and review work</span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mt-5 max-w-xl text-lg text-gray-300"
    >
     <p className="text-2xl text-indigo-500"> Projects, tasks, teams-Everything in one place</p>

    </motion.p>
  </CardContent>
</Card>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 pb-16">
        <div className="flex gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab.name}
              onClick={() => setActive(i)}
              className={`relative rounded-full px-5 py-2 text-sm ${active === i ? "text-primary-foreground" : "text-muted-foreground"}`}
            >
              {active === i && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <span className="relative">{tab.name}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-2xl">{tabs[active].title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                {tabs[active].text}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </section>

      <section id="kanban" className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="mb-8 text-3xl font-semibold">Work on one board</h2>

        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((col, i) => (
            <motion.div
              key={col.name}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <div
                className={`relative h-48 p-4 ${
                  i === 0
                    ? "bg-linear-to-br from-lime-300 to-lime-500"
                    : i === 1
                      ? "bg-linear-to-br from-violet-300 to-violet-500"
                      : "bg-linear-to-br from-orange-300 to-orange-500"
                }`}
              >
                <span className="rounded bg-white px-2 py-1 text-xs font-bold text-zinc-900">
                  0{i + 1}
                </span>
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  {col.tasks.map((task) => (
                    <div
                      key={task}
                      className="rounded-lg bg-white/70 px-3 py-2 text-sm text-zinc-900 backdrop-blur"
                    >
                      {task}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {col.name}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">
                  {i === 0
                    ? "Plan your work."
                    : i === 1
                      ? "Track progress."
                      : "Finish together."}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {i === 0
                    ? "Add tasks and decide what comes first."
                    : i === 1
                      ? "See what your team is working on now."
                      : "Completed work, all in one place."}
                </p>
                <p className="mt-5 flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                  Explore {col.name} <span>→</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="teams"
        className="mx-auto grid max-w-7xl gap-4 px-4 pb-20 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((f) => (
          <Card key={f.title}>
            <CardHeader>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg text-white ${f.color}`}
              >
                <f.icon size={20} />
              </div>
              <CardTitle>{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {f.text}
            </CardContent>
          </Card>
        ))}
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 md:grid-cols-5">
          <div>
            <p className="mb-3 text-sm font-semibold">Product</p>
            <p className="text-sm text-muted-foreground">
              Kanban
              <br />
              Projects
              <br />
              Tasks
              <br />
              Dashboard
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Features</p>
            <p className="text-sm text-muted-foreground">
              Teams
              <br />
              Roles
              <br />
              Priority
              <br />
              Due Date
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Company</p>
            <p className="text-sm text-muted-foreground">
              About
              <br />
              Customers
              <br />
              Careers
              <br />
              Blog
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Resources</p>
            <p className="text-sm text-muted-foreground">
              Documentation
              <br />
              Developers
              <br />
              Status
              <br />
              Support
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Connect</p>
            <p className="text-sm text-muted-foreground">
              Contact us
              <br />
              Community
              <br />
              GitHub
              <br />
              YouTube
            </p>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl gap-6 px-4 pb-8 text-sm text-muted-foreground">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Other Policies</span>
        </div>
      </footer>

      <AuthDialog />
    </div>
  );
}
