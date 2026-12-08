"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Eye, EyeOff } from "lucide-react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // <-- new
  const [isLogin, setIsLogin] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [vaultData, setVaultData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsLoggedIn(
      Boolean(localStorage.getItem("token") && localStorage.getItem("userId")),
    );
  }, []);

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
      if (!isLogin) {
        window.alert("Registration successful! Taking you to your vault.");
      }
      router.push("/dashboard");
    } else {
      alert(data.error || "Failed");
    }
  };

  const fetchVaultActivities = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please log in to view vault activity");
        return;
      }
      const res = await fetch("/api/users", {
        headers: { Authorization: "Bearer " + token },
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to fetch vault data");
        return;
      }
      if (!Array.isArray(data)) {
        alert("Unexpected response while fetching vault data");
        return;
      }
      setVaultData(data);
      setShowModal(true);
    } catch (error) {
      alert("Failed to fetch vault data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <div className="w-full max-w-sm p-4 bg-transparent space-y-4 transform transition-all duration-200">
        <h1 className="text-xl font-semibold text-center text-gray-800 dark:text-gray-100">
          {isLoggedIn
            ? "You're already logged in"
            : isLogin
              ? "Welcome Back"
              : "Create Account"}
        </h1>

        {isLoggedIn ? (
          <button
            onClick={() => router.push("/dashboard")}
            className="w-full py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm"
          >
            Continue to Vault
          </button>
        ) : (
          <>
        <div className="space-y-3">
          {/* Username */}
          <input
            className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-150"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Password with toggle */}
          <div className="relative">
            <input
              className="w-full pr-10 px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-150"
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </div>

        <p
          className="text-xs text-center text-blue-600 dark:text-blue-400 cursor-pointer hover:underline transition-all duration-150"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "No account? Register" : "Have an account? Login"}
        </p>
          </>
        )}

        <button
          onClick={fetchVaultActivities}
          className="w-full py-2 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm"
        >
          {loading ? "Loading..." : "Vault Activities"}
        </button>
      </div>

      {/* Vault Activities Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
          <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative transform transition-all duration-200">
            <button
              className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-lg font-bold"
              onClick={() => setShowModal(false)}
            >
              <X size={16} />
            </button>
            <h2 className="text-lg font-semibold mb-4 text-center text-blue-600 dark:text-blue-400">
              Vault Activities
            </h2>
            {vaultData.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                No data found
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-xs text-left text-gray-800 dark:text-gray-100">
                  <thead className="bg-blue-600 dark:bg-blue-500 text-white">
                    <tr>
                      <th className="px-3 py-2 rounded-tl-md">Username</th>
                      <th className="px-3 py-2 text-center">Vault Entries</th>
                      <th className="px-3 py-2 text-center">First Entry</th>
                      <th className="px-3 py-2 text-center rounded-tr-md">
                        Last Entry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {vaultData.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-150"
                      >
                        <td className="px-3 py-2">{user.username}</td>
                        <td className="px-3 py-2 text-center">
                          {user.totalVaults}
                        </td>
                        <td className="px-3 py-2 text-center">
                          {user.firstVaultDate
                            ? new Date(user.firstVaultDate).toLocaleString()
                            : "—"}
                        </td>
                        <td className="px-3 py-2 text-center">
                          {user.lastVaultDate
                            ? new Date(user.lastVaultDate).toLocaleString()
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
