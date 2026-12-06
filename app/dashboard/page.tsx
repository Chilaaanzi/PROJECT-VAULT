"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  Plus,
  Search,
  List,
  Eye,
  EyeOff,
  Trash,
  ChevronLeft,
  ChevronRight,
  X,
  Bug,
} from "lucide-react";

interface VaultEntry {
  id: number;
  label: string;
  value?: string | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<VaultEntry[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  const [newLabel, setNewLabel] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [checkNumber, setCheckNumber] = useState("");
  const [checkResult, setCheckResult] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(true);
  const [showRevealDialog, setShowRevealDialog] = useState(false);
  const [revealPassword, setRevealPassword] = useState("");
  const [pendingRevealId, setPendingRevealId] = useState<number | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [pendingDelete, setPendingDelete] = useState<{
    id: number;
    label: string;
  } | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Debug modal
  const [showDebugDialog, setShowDebugDialog] = useState(false);
  const [debugData, setDebugData] = useState<any>(null);

  // Load userId and vault entries on client
  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (!id) {
      router.push("/");
      return;
    }
    setUserId(id);

    // Fetch vault entries (without decrypted values initially)
    fetchEntries(id);
  }, [router]);

  const fetchEntries = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/vault/list", {
        headers: token ? { Authorization: "Bearer " + token } : {},
      });
      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        router.push("/");
        return;
      }
      const data = await res.json();
      // Map to hide values initially
      const hiddenEntries = data.map((e: VaultEntry) => ({
        id: e.id,
        label: e.label,
        value: undefined, // hide initially
      }));
      setEntries(hiddenEntries);
      setCurrentPage(1); // Reset to first page on refresh
    } catch (error) {
      console.error("Failed to fetch entries:", error);
      setMessage("Failed to fetch entries");
      setIsSuccess(false);
      setShowMessageDialog(true);
    }
  };

  const handleAdd = async () => {
    if (!userId || !newLabel.trim() || !newNumber.trim()) {
      setMessage("Please fill in all fields");
      setIsSuccess(false);
      setShowMessageDialog(true);
      return;
    }

    try {
      const res = await fetch("/api/vault/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + (localStorage.getItem("token") ?? ""),
        },
        body: JSON.stringify({ label: newLabel, number: newNumber }),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Entry added successfully!");
        setIsSuccess(true);
        setShowMessageDialog(true);
        setNewLabel("");
        setNewNumber("");
        setShowAddDialog(false);
        fetchEntries(userId);
      } else {
        setMessage(data.message || "Failed to add entry");
        setIsSuccess(false);
        setShowMessageDialog(true);
      }
    } catch (error) {
      console.error("Error adding entry:", error);
      setMessage("Failed to add entry");
      setIsSuccess(false);
      setShowMessageDialog(true);
    }
  };

  const handleCheck = async () => {
    if (!userId || !checkNumber.trim()) {
      setMessage("Please enter words or a label to search");
      setIsSuccess(false);
      setShowMessageDialog(true);
      return;
    }

    try {
      const res = await fetch("/api/vault/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + (localStorage.getItem("token") ?? ""),
        },
        body: JSON.stringify({ query: checkNumber }),
      });

      const data = await res.json();
      setCheckResult(
        data.match
          ? `✅ Found: ${data.matches?.join(", ") || data.label}`
          : "❌ Not found in your vault",
      );
    } catch (error) {
      console.error("Error checking entry:", error);
      setCheckResult("❌ Error checking entry");
    }
  };

  const handleDecrypt = (id: number) => {
    setPendingRevealId(id);
    setRevealPassword("");
    setShowRevealDialog(true);
  };

  const confirmReveal = async () => {
    if (!userId || pendingRevealId === null) return;
    if (!revealPassword) {
      setMessage("Please enter your account password");
      setIsSuccess(false);
      setShowMessageDialog(true);
      return;
    }

    try {
      const res = await fetch("/api/vault/decrypt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + (localStorage.getItem("token") ?? ""),
        },
        body: JSON.stringify({
          vaultId: pendingRevealId,
          password: revealPassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setEntries((prev) =>
          prev.map((e) =>
            e.id === pendingRevealId ? { ...e, value: data.value } : e,
          ),
        );
        setShowRevealDialog(false);
        setRevealPassword("");
        setPendingRevealId(null);
      } else {
        setMessage(data.message || "Failed to decrypt this entry!");
        setIsSuccess(false);
        setShowMessageDialog(true);
      }
    } catch (error) {
      console.error("Error decrypting entry:", error);
      setMessage("Failed to decrypt this entry!");
      setIsSuccess(false);
      setShowMessageDialog(true);
    }
  };

  const handleDelete = (id: number, label: string) => {
    setPendingDelete({ id, label });
    setDeletePassword("");
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!userId || !pendingDelete) return;
    if (!deletePassword) {
      setMessage("Please enter your account password");
      setIsSuccess(false);
      setShowMessageDialog(true);
      return;
    }

    try {
      const res = await fetch("/api/vault/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + (localStorage.getItem("token") ?? ""),
        },
        body: JSON.stringify({
          vaultId: pendingDelete.id,
          password: deletePassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setEntries((prev) => prev.filter((e) => e.id !== pendingDelete.id));
        setShowDeleteDialog(false);
        setDeletePassword("");
        setPendingDelete(null);
        setMessage("Entry deleted successfully!");
        setIsSuccess(true);
        setShowMessageDialog(true);
      } else {
        setMessage(data.message || "Failed to delete entry!");
        setIsSuccess(false);
        setShowMessageDialog(true);
      }
    } catch (error) {
      console.error("Error deleting entry:", error);
      setMessage("Failed to delete entry!");
      setIsSuccess(false);
      setShowMessageDialog(true);
    }
  };

  const handleHide = (id: number) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, value: undefined } : e)),
    );
  };

  if (!userId) return null;

  const indexOfLastEntry = currentPage * itemsPerPage;
  const indexOfFirstEntry = indexOfLastEntry - itemsPerPage;
  const currentEntries = entries.slice(indexOfFirstEntry, indexOfLastEntry);
  const totalPages = Math.ceil(entries.length / itemsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <main className="flex overflow-x-hidden min-h-screen py-20 items-start justify-center bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200 p-4">
      <div className="w-full max-w-2xl bg-transparent space-y-4 transform transition-all duration-200">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <Lock size={20} /> My Secure Vault
          </h1>
        </div>

        {/* Top Bar: Search, Add, Debug */}
        <section className="bg-transparent space-y-2">
          <div className="flex flex-wrap justify-end items-center gap-2">
            <div className="flex-1 flex  items-center gap-2">
              <input
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-150"
                placeholder="Search by label or words"
                type="text"
                value={checkNumber}
                onChange={(e) => setCheckNumber(e.target.value)}
              />
              <button
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm flex items-center gap-1"
                onClick={handleCheck}
              >
                <Search size={14} /> Check
              </button>
            </div>
            <button
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm flex items-center gap-1"
              onClick={() => setShowAddDialog(true)}
            >
              <Plus size={14} /> Add
            </button>
            <button
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded text-sm text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-150 flex items-center gap-1"
              onClick={async () => {
                if (!userId) return;
                try {
                  const res = await fetch("/api/vault/dbstatus", {
                    headers: {
                      Authorization: "Bearer " + (localStorage.getItem("token") ?? ""),
                    },
                  });
                  const data = await res.json();
                  setDebugData(data);
                  setShowDebugDialog(true);
                } catch (error) {
                  console.error("Failed to fetch DB status", error);
                  setDebugData({
                    success: false,
                    message: "Failed to fetch DB status",
                  });
                  setShowDebugDialog(true);
                }
              }}
            >
              <Bug size={16} /> Debug
            </button>
          </div>
          {checkResult && (
            <div
              className={`p-2 rounded-md text-sm ${
                checkResult.includes("✅")
                  ? "bg-green-50 dark:bg-green-900/50 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-700"
                  : "bg-red-50 dark:bg-red-900/50 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-700"
              }`}
            >
              {checkResult}
            </div>
          )}
        </section>

        {/* Vault List */}
        <section className="bg-transparent space-y-2">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <List size={18} /> Vault Entries
          </h2>
          {entries.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              No entries yet. Add your first entry using the button above.
            </p>
          ) : (
            <>
              <ul className="space-y-1 max-h-60 overflow-y-auto">
                {currentEntries.map((e) => (
                  <li
                    key={e.id}
                    className="border-b border-gray-200 dark:border-gray-600 py-2 flex justify-between items-center"
                  >
                    <div className="flex-1 text-sm text-gray-900 dark:text-gray-100">
                      <strong>{e.label}:</strong>{" "}
                      <span className="text-gray-700 dark:text-gray-300">
                        {e.value !== undefined
                          ? e.value !== null
                            ? e.value
                            : "❌ Decryption failed"
                          : "🔒 Hidden"}
                      </span>
                    </div>
                    <div className="flex gap-1 ml-2">
                      {e.value === undefined ? (
                        <button
                          className="px-2 py-1 bg-blue-600 dark:bg-blue-500 text-white rounded-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-150 text-xs flex items-center gap-1"
                          onClick={() => handleDecrypt(e.id)}
                        >
                          <Eye size={12} />
                        </button>
                      ) : (
                        <button
                          className="px-2 py-1 bg-gray-600 dark:bg-gray-500 text-white rounded-sm hover:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-150 text-xs flex items-center gap-1"
                          onClick={() => handleHide(e.id)}
                        >
                          <EyeOff size={12} />
                        </button>
                      )}
                      <button
                        className="px-2 py-1 bg-red-600 dark:bg-red-500 text-white rounded-sm hover:bg-red-700 dark:hover:bg-red-600 transition-all duration-150 text-xs flex items-center gap-1"
                        onClick={() => handleDelete(e.id, e.label)}
                      >
                        <Trash size={12} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 disabled:opacity-50"
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 disabled:opacity-50"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </>
          )}
        </section>

        {/* Add Entry Dialog */}
        {showAddDialog && (
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative transform transition-all duration-200">
              <button
                className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-lg font-bold"
                onClick={() => setShowAddDialog(false)}
              >
                <X size={16} />
              </button>
              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <Plus size={18} /> Add New Entry
              </h2>
              <div className="space-y-3">
                <input
                  className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-150"
                  placeholder="Label (e.g., NRC, Bank Account)"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                />
                <input
                  className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-150"
                  placeholder="Number"
                  type="text"
                  value={newNumber}
                  onChange={(e) => setNewNumber(e.target.value)}
                />
                <button
                  className="w-full py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-150 text-sm flex items-center justify-center gap-2"
                  onClick={handleAdd}
                >
                  <Plus size={16} /> Save Entry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Password Confirmation Dialog */}
        {showRevealDialog && (
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
            <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative">
              <button
                className="absolute top-3 right-3 text-gray-500 dark:text-gray-400"
                onClick={() => {
                  setShowRevealDialog(false);
                  setRevealPassword("");
                  setPendingRevealId(null);
                }}
              >
                <X size={16} />
              </button>
              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100">
                Confirm your password
              </h2>
              <input
                className="w-full px-3 py-2 mb-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                placeholder="Account password"
                type="password"
                value={revealPassword}
                onChange={(e) => setRevealPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") confirmReveal();
                }}
              />
              <button
                className="w-full py-2 bg-blue-600 text-white rounded-md text-sm"
                onClick={confirmReveal}
              >
                Reveal
              </button>
            </div>
          </div>
        )}

        {/* Password-Confirmed Delete Dialog */}
        {showDeleteDialog && pendingDelete && (
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
            <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative">
              <button
                className="absolute top-3 right-3 text-gray-500 dark:text-gray-400"
                onClick={() => {
                  setShowDeleteDialog(false);
                  setDeletePassword("");
                  setPendingDelete(null);
                }}
              >
                <X size={16} />
              </button>
              <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
                Delete &quot;{pendingDelete.label}&quot;?
              </h2>
              <p className="text-sm mb-3 text-gray-600 dark:text-gray-300">
                Enter your account password to confirm deletion.
              </p>
              <input
                className="w-full px-3 py-2 mb-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                placeholder="Account password"
                type="password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") confirmDelete();
                }}
              />
              <button
                className="w-full py-2 bg-red-600 text-white rounded-md text-sm"
                onClick={confirmDelete}
              >
                Delete Entry
              </button>
            </div>
          </div>
        )}

        {/* Message Dialog */}
        {showMessageDialog && (
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
            <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative transform transition-all duration-200">
              <button
                className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-lg font-bold"
                onClick={() => setShowMessageDialog(false)}
              >
                <X size={16} />
              </button>
              <p
                className={`text-sm text-center ${
                  isSuccess
                    ? "text-green-800 dark:text-green-200"
                    : "text-red-800 dark:text-red-200"
                }`}
              >
                {message}
              </p>
            </div>
          </div>
        )}

        {/* Debug / DB Status Dialog */}
        {showDebugDialog && (
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3">
            <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 relative transform transition-all duration-200 overflow-auto max-h-[80vh]">
              <button
                className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-lg font-bold"
                onClick={() => setShowDebugDialog(false)}
              >
                <X size={20} />
              </button>
              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <Bug size={18} /> Database Debug Mode
              </h2>
              {debugData ? (
                <pre className="bg-gray-100 dark:bg-gray-700 p-3 rounded text-sm text-gray-800 dark:text-gray-100 overflow-x-auto">
                  {JSON.stringify(debugData, null, 2)}
                </pre>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">
                  Loading data...
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
