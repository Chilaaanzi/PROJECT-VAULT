"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  const handleSubmit = async () => {
    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";

    const res = await fetch(endpoint, {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);
      router.push("/dashboard");
    } else {
      alert(data.error || "Failed");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-lg rounded p-8 w-80 space-y-4">
        <h1 className="text-xl font-bold text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h1>
        <input
          className="border rounded p-2 w-full"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="border rounded p-2 w-full"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white rounded py-2"
        >
          {isLogin ? "Login" : "Register"}
        </button>
        <p
          className="text-sm text-blue-600 text-center cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "No account? Register" : "Have an account? Login"}
        </p>
      </div>
    </main>
  );
}
