"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import {
  fetchUsers,
  changeUserRole,
  deleteUserById,
} from "@/store/slice/user.slice";

const UserPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users } = useSelector((state: RootState) => state.user);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    dispatch(fetchUsers({ search, role: filterRole }));
  }, [dispatch, search, filterRole]);

  const changeRole = async (userId: string, role: string) => {
    await dispatch(changeUserRole({ userId, role }));
  };

  const deleteUser = async (userId: string) => {
    await dispatch(deleteUserById(userId));
  };

 
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Users</h1>

      <div className="flex gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="border rounded-lg p-2 w-full"
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Project Manager</option>
          <option value="team-member">Team Member</option>
        </select>
      </div>

      {users.map((user) => (
        <div
          key={user.$id}
          className="flex items-center justify-between border rounded-xl p-4 mb-3"
        >
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-sm text-muted-foreground">{user.phone}</p>
          </div>

          <div className="flex gap-3">
            <select
              value={user.role}
              onChange={(e) => changeRole(user.$id, e.target.value)}
              className="border rounded-lg p-2"
            >
              <option value="admin">Admin</option>
              <option value="manager">Project Manager</option>
              <option value="team-member">Team Member</option>
            </select>

            <button
              onClick={() => deleteUser(user.$id)}
              className="bg-red-600 text-white rounded-lg px-4 py-2"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserPage;