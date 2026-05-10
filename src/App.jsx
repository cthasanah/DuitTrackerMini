// ============================================================
// DuitTracker Mini — Phase 4: LocalStorage Integration
// Data now persists in the browser between sessions.
// ============================================================

import { useState, useEffect } from "react";

// --- LocalStorage key ---
const STORAGE_KEY = "duittracker-transactions";

// --- Fixed category lists (based on type) ---
const INCOME_CATEGORIES = ["Salary", "Freelance", "Gift", "Other"];
const EXPENSE_CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

function App() {
  // ──────────────────────────────────────
  // STATE: transactions array (loaded from LocalStorage)
  // ──────────────────────────────────────
  const [transactions, setTransactions] = useState(() => {
    // This function runs ONCE when the app first opens.
    // It checks if there's saved data in the browser.
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // ──────────────────────────────────────
  // EFFECT: auto-save to LocalStorage on every change
  // ──────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]); // ← runs whenever transactions array changes

  // ──────────────────────────────────────
  // STATE: form fields
  // ──────────────────────────────────────
  const [type, setType] = useState("expense");      // "income" or "expense"
  const [title, setTitle] = useState("");            // e.g. "Nasi Kandar"
  const [amount, setAmount] = useState("");          // kept as string for input control
  const [category, setCategory] = useState("");      // e.g. "Food"
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]); // default to today

  // Pick the right category list based on type
  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  // ──────────────────────────────────────
  // HANDLER: switch type toggle
  // ──────────────────────────────────────
  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(""); // reset category when type changes
  };

  // ──────────────────────────────────────
  // HANDLER: form submit → add transaction
  // ──────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page from refreshing

    // Prevent empty title spaces (HTML validation handles the rest)
    if (!title.trim()) return;

    // Format date from "2026-05-10" → "10/05/2026"
    const [y, m, d] = date.split("-");
    const formattedDate = `${d}/${m}/${y}`;

    // Build new transaction object (matching brief's data structure)
    const newTransaction = {
      id: Date.now(),                     // unique ID using timestamp
      title: title.trim(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),  // ensure 2 decimal places
      type: type,
      category: category,
      date: formattedDate,
    };

    // Add to front of array (terbaru di atas / newest first)
    setTransactions([newTransaction, ...transactions]);

    // Reset form fields
    setTitle("");
    setAmount("");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    // Keep the current type toggle (don't reset it)
  };

  // ──────────────────────────────────────
  // HANDLER: delete transaction
  // ──────────────────────────────────────
  const handleDelete = (id) => {
    setTransactions(transactions.filter((txn) => txn.id !== id));
  };

  // ──────────────────────────────────────
  // CALCULATIONS: derive totals from transactions
  // ──────────────────────────────────────
  const totalIncome  = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance      = totalIncome - totalExpense;

  // Helper: format number as "1,234.56"
  const formatRM = (num) => num.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // ──────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────
  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans max-w-md mx-auto border-x border-dark-800 shadow-2xl relative flex flex-col">

      {/* ========== HEADER ========== */}
      <header className="pt-8 pb-4 px-4 text-center">
        <div className="inline-flex items-center gap-2">
          <span className="text-3xl">💰</span>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
            DuitTracker Mini
          </h1>
        </div>
        <p className="text-sm text-gray-400 mt-1">Rekod duit masuk &amp; keluar dengan mudah</p>
      </header>

      {/* ========== SUMMARY CARDS (live calculations) ========== */}
      <section id="summary-cards" className="px-4 mt-2">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600/30 to-purple-600/20 border border-indigo-500/20 p-4 text-center backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">Balance</p>
            <p className={`text-xl font-bold mt-1 ${balance >= 0 ? "text-white" : "text-red-400"}`}>RM {formatRM(balance)}</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-emerald-600/30 to-green-600/20 border border-emerald-500/20 p-4 text-center backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">Income</p>
            <p className="text-xl font-bold mt-1 text-emerald-400">RM {formatRM(totalIncome)}</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-red-600/30 to-rose-600/20 border border-red-500/20 p-4 text-center backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-red-300">Expense</p>
            <p className="text-xl font-bold mt-1 text-red-400">RM {formatRM(totalExpense)}</p>
          </div>
        </div>
      </section>

      {/* ========== INPUT FORM ========== */}
      <section id="input-form" className="px-4 mt-8">
        <div className="rounded-2xl bg-dark-800 border border-dark-600/50 p-5">
          <h2 className="text-base font-bold mb-4 text-gray-200">Tambah Transaksi</h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Type Toggle (Income / Expense) */}
            <div className="flex rounded-xl bg-dark-700 p-1">
              <button
                type="button"
                onClick={() => handleTypeChange("income")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 ${
                  type === "income"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "text-gray-400 hover:text-gray-200 border border-transparent"
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("expense")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 ${
                  type === "expense"
                    ? "bg-red-500/20 text-red-400 border border-red-500/30"
                    : "text-gray-400 hover:text-gray-200 border border-transparent"
                }`}
              >
                Expense
              </button>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-xs font-medium text-gray-400 mb-1.5">
                Tajuk
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder='cth. "Nasi Kandar"'
                required
                maxLength="40"
                className="w-full rounded-xl bg-dark-700 border border-dark-600 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue transition-all duration-200"
              />
            </div>

            {/* Amount */}
            <div>
              <label htmlFor="amount" className="block text-xs font-medium text-gray-400 mb-1.5">
                Jumlah (RM)
              </label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-xl bg-dark-700 border border-dark-600 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue transition-all duration-200"
              />
            </div>

            {/* Category — changes based on type! */}
            <div>
              <label htmlFor="category" className="block text-xs font-medium text-gray-400 mb-1.5">
                Kategori
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-xl bg-dark-700 border border-dark-600 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue transition-all duration-200 appearance-none"
              >
                <option value="">Pilih kategori...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block text-xs font-medium text-gray-400 mb-1.5">
                Tarikh
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                max={new Date().toISOString().split("T")[0]}
                className="w-full rounded-xl bg-dark-700 border border-dark-600 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue transition-all duration-200"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-blue to-indigo-500 text-white font-semibold text-sm hover:from-indigo-500 hover:to-accent-blue active:scale-[0.98] transition-all duration-200 shadow-lg shadow-accent-blue/20"
            >
              + Tambah
            </button>

          </form>
        </div>
      </section>

      {/* ========== TRANSACTION LIST ========== */}
      <section id="transaction-list" className="px-4 mt-8 flex-1">
        <h2 className="text-base font-bold mb-4 text-gray-200">Sejarah Transaksi</h2>

        {/* Empty state */}
        {transactions.length === 0 && (
          <div className="text-center py-12 bg-dark-800/50 rounded-2xl border border-dark-700/50 border-dashed">
            <p className="text-4xl mb-3 opacity-80">📭</p>
            <p className="text-sm text-gray-400">Belum ada transaksi.</p>
            <p className="text-xs text-gray-500 mt-1">Tambah rekod pertama anda di atas.</p>
          </div>
        )}

        {/* Transaction items */}
        <div className="space-y-3">
          {transactions.map((txn) => (
            <div
              key={txn.id}
              className={`flex items-center justify-between rounded-xl bg-dark-800 border p-4 transition-all duration-200 hover:bg-dark-700 ${
                txn.type === "income"
                  ? "border-emerald-500/20"
                  : "border-red-500/20"
              }`}
            >
              {/* Left side: info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white truncate">{txn.title}</p>
                  <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full bg-dark-700 text-gray-400">
                    {txn.category}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{txn.date}</p>
              </div>

              {/* Right side: amount + delete */}
              <div className="flex items-center gap-3 ml-3">
                <p className={`text-sm font-bold ${
                  txn.type === "income" ? "text-emerald-400" : "text-red-400"
                }`}>
                  {txn.type === "income" ? "+" : "-"} RM {txn.amount.toFixed(2)}
                </p>
                <button
                  type="button"
                  onClick={() => handleDelete(txn.id)}
                  className="text-gray-600 hover:text-red-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/50 rounded-md p-1"
                  aria-label={`Delete ${txn.title}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="text-center py-6 mt-8 border-t border-dark-800 text-xs text-gray-500">
        <p>DuitTracker Mini &copy; {new Date().getFullYear()}</p>
        <p className="mt-0.5">Dibuat untuk Vibe 102</p>
      </footer>

    </div>
  );
}

export default App;
