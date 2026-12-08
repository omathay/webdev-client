"use client";

import { useEffect, useState } from "react";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/users/page";

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [role, setRole] = useState("");
    const [name, setName] = useState("");
    
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState<User | null>(null);
    const fetchUsers = async () => {
        setUsers((await client.findAllUsers()) as User[]);
    };
    const filterUsersByRole = async (role: string) => {
        setRole(role);
        if (role) {
            setUsers((await client.findUsersByRole(role)) as User[]);
        } else {
            fetchUsers();
        }
    };
    const createUser = async () => {
        const username = `newuser${Date.now()}`;
        const newUser = await client.createUser({
            firstName: "New",
            lastName: `User ${users.length + 1}`,
            username,
            email: `email${users.length +1}@neu.edu`,
            password: "password123",
            section: "S101",
            role: role || "STUDENT",
        });
        setUsers([...users, newUser]);
    };
    const startEditing = () => {
        setDraft(selectedUser);
        setEditing(true);
    };
    const saveUser = async () => {
        if (!draft) return;
        const updated = (await client.updateUser(draft)) as User;
        setUsers(users.map((u) => (u._id === updated._id ? updated : u)));
        setSelectedUser(updated);
        setEditing(false);
    };
    const deleteUser = async () => {
        if (!selectedUser) return;
        await client.deleteUser(selectedUser._id);
        setUsers(users.filter((u) => u._id !== selectedUser._id));
        setSelectedUser(null);
    };
    const closeDetails = () => {
        setSelectedUser(null);
        setEditing(false);
    };
    const visibleUsers = users.filter((u) =>
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(name.toLowerCase())
    );

    useEffect(() => {
        void fetchUsers();
    }, []);

    return (
        <div id="wd-lab6-users">
            <h3>Users</h3>
            <div className="mb-2 flex flex-wrap gap-2">
                <button 
                    type="button" 
                    id="wd-add-people" 
                    className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
                    onClick={() => void createUser()}
                    >
                    + Users
                </button>
                <input 
                    id="wd-filter-by-name"
                    className="rounded border border-neutral-300 px-2 py-1" 
                    placeholder="Search people"
                    value={name}
                    onChange={(e) => setName(e.target.value)} 
                    >
                </input>
                <select 
                    id="wd-select-role"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={role}
                    onChange={(e) => filterUsersByRole(e.target.value)}>
                    <option value="">All Roles</option>
                    <option value="STUDENT">Students</option>
                    <option value="TA">Assistants</option>
                    <option value="FACULTY">Faculty</option>
                    <option value="ADMIN">Administrators</option>
                </select>
            </div>
            <div id="wd-people-table-lab6" className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-neutral-300">
                            <th className="p-2">Name</th>
                            <th className="p-2">Role</th>
                            <th className="p-2">Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visibleUsers.map((user) => (
                            <tr key={user._id} className="border-b border-neutral-200">
                                <td className="p-2">
                                    <a id="wd-name-link" href="#"
                                        className=" text-blue-600 underline"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setSelectedUser(user);
                                            setEditing(false);
                                        }}>
                                        {user.firstName} {user.lastName}
                                    </a>
                                </td>
                                <td className="p-2">{user.role}</td>
                                <td className="p-2">{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {selectedUser && (
                <div
                    id="wd-lab6-people-details"
                    className="wd-people-details mt-3 rounded border border-neutral-300 p-3">
                    {!editing ? (
                        <>
                            <div className="text-danger wd-name text-lg text-red-700">
                                <span>{selectedUser.firstName} {selectedUser.lastName}</span>
                            </div>
                            <p><b>Roles:</b> <span className="wd-roles">{selectedUser.role}</span></p>
                            <p><b>Login ID:</b> <span className="wd-login-id">{selectedUser.loginId}</span></p>
                        </>
                    ) : (
                        draft && (
                            <>
                                <input
                                    className="wd-edit-first-name me-2 mb-2 rounded border border-neutral-300 px-2 py-1"
                                    value={draft.firstName}
                                    onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
                                />
                                <input
                                    className="wd-edit-last-name mb-2 rounded border border-neutral-300 px-2 py-1"
                                    value={draft.lastName}
                                    onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
                                />
                                <p>
                                    <b>Roles:</b>{" "}
                                    <select
                                        className="wd-edit-role rounded border border-neutral-300 px-2 py-1"
                                        value={draft.role}
                                        onChange={(e) => setDraft({ ...draft, role: e.target.value })}>
                                        <option value="STUDENT">Students</option>
                                        <option value="TA">Assistants</option>
                                        <option value="FACULTY">Faculty</option>
                                        <option value="ADMIN">Administrators</option>
                                    </select>
                                </p>
                                <p><b>Login ID:</b> <span className="wd-login-id">{draft.loginId}</span></p>
                            </>
                        )
                    )}
                    <div className="mt-2 flex gap-2">
                        {!editing ? (
                            <button type="button" onClick={startEditing}
                                className="wd-edit rounded bg-yellow-400 px-3 py-1 text-sm">
                                Edit
                            </button>
                        ) : (
                            <button type="button" onClick={() => void saveUser()}
                                className="wd-save rounded bg-green-600 px-3 py-1 text-sm text-white">
                                Save
                            </button>
                        )}
                        <button type="button" onClick={() => void deleteUser()}
                            className="wd-delete rounded bg-red-600 px-3 py-1 text-sm text-white">
                            Delete
                        </button>
                        <button type="button" onClick={closeDetails}
                            className="wd-cancel rounded bg-neutral-200 px-3 py-1 text-sm">
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
