"use client";
import { useEffect, useState } from "react";
import PeopleTable from "../../courses/[cid]/people/Table";
import * as client from "../client";

export type User = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
  email?: string;
  loginId?: string;
  section?: string;
  lastActivity?: string;
  totalActivity?: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    setUsers((await client.findAllUsers()) as User[]);
  };
  useEffect(() => {
    void fetchUsers();
  }, []);

  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const filterUsersByRole = async (role: string) => {
    setRole(role);
    if (role) {
      setUsers((await client.findUsersByRole(role)) as User[]);
    } else {
      fetchUsers();
    }
  };

  const filterUsersByName = async (name: string) => {
    setName(name);
    if (name) {
      setUsers((await client.findUsersByPartialName(name)) as User[]);
    } else {
      fetchUsers();
    }
  };
  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  return (
    <div id="wd-account-users">
      <h3>Users</h3>
      <button
        type="button"
        onClick={() => void createUser()}
        id="wd-add-people"
        className="float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        + Users
      </button>
      <input
        onChange={(e) => filterUsersByName(e.target.value)}
        value={name}
        placeholder="Search people"
        className="wd-filter-by-name me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1"
      />
      <select
        value={role}
        onChange={(e) => filterUsersByRole(e.target.value)}
        className="wd-select-role mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />
    </div>
  );
}