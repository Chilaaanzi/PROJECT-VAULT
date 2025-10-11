"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [title] = useState("ZVault");
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    setShowLogout(pathname === "/dashboard");
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    router.push("/");
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 py-3 z-50 transition-all duration-300">
      <h1
        onClick={() => router.push("/")}
        className="text-xl font-semibold text-blue-700 dark:text-blue-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 transition-colors select-none"
      >
        {title}
      </h1>

      {showLogout && (
        <button
          onClick={handleLogout}
          className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center gap-1 transition-colors duration-150"
        >
          signout <LogOut size={16} />
        </button>
      )}
    </header>
  );
}
