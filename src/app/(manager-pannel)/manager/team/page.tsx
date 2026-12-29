"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { AppDispatch, RootState } from "@/store/store";
import {
  fetchTeamData,
  createTeam,
  saveTeamUser,
  updateLocalUser,
  setMessage,
} from "@/store/slice/team.slice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminTeam() {
  const dispatch = useDispatch<AppDispatch>();
  const { users, teams, message } = useSelector(
    (state: RootState) => state.team
  );
  const [teamName, setTeamName] = useState("");
  const [managerId, setManagerId] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    dispatch(fetchTeamData());
  }, [dispatch]);

  const handleCreate = () => {
    if (!teamName.trim() || !managerId) {
      dispatch(setMessage("Enter team name and select a manager"));
      return;
    }
    dispatch(
      createTeam({
        name: teamName.trim(),
        managerId,
        description: description.trim(),
      } as any)
    );
    setTeamName("");
    setManagerId("");
    setDescription("");
  };

  const managerName = (id?: string) =>
    users.find((u) => u.$id === id)?.name || "No manager";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-5 space-y-6"
    >
      <h1 className="text-2xl font-bold">Teams</h1>
      {message && <Badge variant="secondary">{message}</Badge>}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Create Team</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-3">
          <Input
            placeholder="Team name"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
          />
          <select
            className="border rounded-md px-2 text-sm bg-background"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
          >
            <option value="">Select manager</option>
            {users
              .filter((u) => u.role?.includes("manager"))
              .map((u) => (
                <option key={u.$id} value={u.$id}>
                  {u.name}
                </option>
              ))}
          </select>
          <Input
            placeholder="Work description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Button onClick={handleCreate}>Create Team</Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {teams.map((t, i) => (
          <motion.div
            key={t.$id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3 }}
          >
            <Card className="border-t-4 border-t-black">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  {t.name}
                  <Badge variant="secondary">
                    {users.filter((u) => u.teamID === t.$id).length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-sm">
                <p className="text-muted-foreground">
                  Manager: {managerName((t as any).managerID)}
                </p>
                <p>
                  Members:{" "}
                  {users
                    .filter((u) => u.teamID === t.$id)
                    .map((u) => u.name)
                    .join(", ") || "None"}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Teams</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Work</TableHead>
                <TableHead>Members</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teams.map((t) => (
                <TableRow key={t.$id}>
                  <TableCell className="font-medium">{t.name}</TableCell>
                  <TableCell>{managerName((t as any).managerID)}</TableCell>
                  <TableCell>{(t as any).description || "-"}</TableCell>
                  <TableCell>
                    {users
                      .filter((u) => u.teamID === t.$id)
                      .map((u) => u.name)
                      .join(", ") || "No members yet"}
                  </TableCell>
                </TableRow>
              ))}
              {teams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-muted-foreground">
                    No teams yet. Create one above.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <h2 className="text-xl font-bold">Assign Members</h2>
      <Card>
        <CardContent className="pt-4 space-y-2">
          {users.map((u) => (
            <div
              key={u.$id}
              className="flex items-center gap-3 border-b pb-2 last:border-0"
            >
              <div className="flex-1">
                <p className="font-semibold text-sm">{u.name}</p>
                <p className="text-xs text-muted-foreground">{u.email}</p>
              </div>
              <Badge variant="outline">{u.role}</Badge>
              <select
                className="border rounded-md px-2 py-1.5 text-sm bg-background"
                value={u.role || "team"}
                onChange={(e) =>
                  dispatch(
                    updateLocalUser({ id: u.$id, key: "role", value: e.target.value })
                  )
                }
              >
                <option value="admin">Admin</option>
                <option value="manager">Project Manager</option>
                <option value="team">Team</option>
              </select>
              <select
                className="border rounded-md px-2 py-1.5 text-sm bg-background"
                value={u.teamID || ""}
                onChange={(e) =>
                  dispatch(
                    updateLocalUser({ id: u.$id, key: "teamID", value: e.target.value })
                  )
                }
              >
                <option value="">No team</option>
                {teams.map((t) => (
                  <option key={t.$id} value={t.$id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <Button size="sm" onClick={() => dispatch(saveTeamUser(u))}>
                Save
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}