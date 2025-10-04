"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface VaultEntry {
  id: number;
  label: string;
  value?: number | null; // decrypted value or null if failed
}

export default function DashboardPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<VaultEntry[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  const [newLabel, setNewLabel] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [checkNumber, setCheckNumber] = useState("");
  const [checkResult, setCheckResult] = useState("");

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
      const res = await fetch(`/api/vault/list?userId=${id}`);
      const data = await res.json();
      // Map to hide values initially
      const hiddenEntries = data.map((e: VaultEntry) => ({
        id: e.id,
        label: e.label,
        value: undefined, // hide initially
      }));
      setEntries(hiddenEntries);
    } catch (error) {
      console.error("Failed to fetch entries:", error);
    }
  };

  const handleAdd = async () => {
    if (!userId || !newLabel.trim() || !newNumber.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch("/api/vault/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, label: newLabel, number: newNumber }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Entry added successfully!");
        setNewLabel("");
        setNewNumber("");
        // Refresh list
        fetchEntries(userId);
      } else {
        alert(data.message || "Failed to add entry");
      }
    } catch (error) {
      console.error("Error adding entry:", error);
      alert("Failed to add entry");
    }
  };

  const handleCheck = async () => {
    if (!userId || !checkNumber.trim()) {
      alert("Please enter a number to check");
      return;
    }

    try {
      const res = await fetch("/api/vault/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, number: checkNumber }),
      });

      const data = await res.json();
      setCheckResult(
        data.match ? `✅ Found: ${data.label}` : "❌ Not found in your vault",
      );
    } catch (error) {
      console.error("Error checking entry:", error);
      setCheckResult("❌ Error checking entry");
    }
  };

  const handleDecrypt = async (id: number) => {
    if (!userId) return;

    try {
      const res = await fetch("/api/vault/decrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, vaultId: id }),
      });

      const data = await res.json();

      if (data.success) {
        setEntries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, value: data.value } : e)),
        );
      } else {
        alert(data.message || "Failed to decrypt this entry!");
      }
    } catch (error) {
      console.error("Error decrypting entry:", error);
      alert("Failed to decrypt this entry!");
    }
  };

  const handleDelete = async (id: number, label: string) => {
    if (!userId) return;

    const confirmDelete = confirm(
      `Are you sure you want to delete "${label}"? This action cannot be undone.`,
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/vault/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, vaultId: id }),
      });

      const data = await res.json();

      if (data.success) {
        // Remove from local state
        setEntries((prev) => prev.filter((e) => e.id !== id));
        alert("Entry deleted successfully!");
      } else {
        alert(data.message || "Failed to delete entry!");
      }
    } catch (error) {
      console.error("Error deleting entry:", error);
      alert("Failed to delete entry!");
    }
  };

  const handleHide = (id: number) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, value: undefined } : e)),
    );
  };

  if (!userId) return null;

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">🔐 My Vault</h1>
          <button
            className="text-sm text-red-600 hover:text-red-800"
            onClick={() => {
              localStorage.removeItem("userId");
              router.push("/");
            }}
          >
            Logout
          </button>
        </div>

        {/* Add Entry */}
        <section className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            ➕ Add New Entry
          </h2>
          <input
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Label (e.g., NRC, Bank Account)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <input
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Number"
            type="text"
            value={newNumber}
            onChange={(e) => setNewNumber(e.target.value)}
          />
          <button
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-full"
            onClick={handleAdd}
          >
            Save Entry
          </button>
        </section>

        {/* Check Entry */}
        <section className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            🔍 Check Entry
          </h2>
          <input
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter number to check if it exists"
            type="text"
            value={checkNumber}
            onChange={(e) => setCheckNumber(e.target.value)}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-full"
            onClick={handleCheck}
          >
            Check Number
          </button>
          {checkResult && (
            <div
              className={`mt-4 p-4 rounded-lg ${
                checkResult.includes("✅")
                  ? "bg-green-50 text-green-800 border border-green-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {checkResult}
            </div>
          )}
        </section>

        {/* Vault List */}
        <section className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            📋 Vault Entries
          </h2>
          {entries.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No entries yet. Add your first entry above.
            </p>
          ) : (
            <ul className="space-y-3">
              {entries.map((e) => (
                <li
                  key={e.id}
                  className="border border-gray-200 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
                >
                  <div className="flex-1">
                    <strong className="text-gray-900">{e.label}:</strong>{" "}
                    <span className="text-gray-700">
                      {e.value !== undefined
                        ? e.value !== null
                          ? e.value
                          : "❌ Decryption failed"
                        : "🔒 Hidden"}
                    </span>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {e.value === undefined ? (
                      <button
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                        onClick={() => handleDecrypt(e.id)}
                      >
                        Decrypt
                      </button>
                    ) : (
                      <button
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                        onClick={() => handleHide(e.id)}
                      >
                        Hide
                      </button>
                    )}
                    <button
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                      onClick={() => handleDelete(e.id, e.label)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
