"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";
import axios from "axios";

export default function Signup() {
  const [user, setUser] = useState({ username: "", password: "", role: "STUDENT"})
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [error, setError] = useState("");

  const signup = async () => {
    try {
      const current = await client.signup(user);
      setError("");
      setCurrentUser(current);
      router.push("/account/profile");
    } catch (e) {
      setError(
        axios.isAxiosError(e)
          ? e.response?.data?.message ?? "Sign up failed"
          : "Sign up failed"
      )
    }
  };

  return (
    <div id="wd-signup-screen">
      <h3>Sign up</h3>
      {error && <p id="wd-signup-error" className="text-red-600">{error}</p>}
      <input
        id="wd-username"
        placeholder="username"
        value={user.username}
        onChange={(e) => setUser({...user, username: e.target.value})}
      />
      <input
        id="wd-password"
        placeholder="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value})}
      />
      <select
        id="wd-role"
        value={user.role}
        onChange={(e) => setUser({ ...user, role: e.target.value })}
      >
        <option value="STUDENT">Student</option>
        <option value="FACULTY">Faculty</option>
      </select>
      <button type="button" onClick={signup} id="wd-signup-btn">
        Sign up
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
    </div>
  );
}