"use client";

import { useState } from "react";

export default function Footer() {
  const [developer] = useState("William Lombe");
  const year = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 py-3 text-center text-sm text-gray-600 dark:text-gray-400 transition-all duration-300 z-50">
      <p className="hover:text-blue-600 dark:hover:text-blue-400 cursor-default select-none">
        © {year} Developed by <span className="font-medium">{developer}</span>
      </p>
    </footer>
  );
}
