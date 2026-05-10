📄 Final Project Brief: DuitTracker Mini
App Name: DuitTracker Mini

App Goal: Aplikasi ringkas untuk rekod duit masuk (Income) dan duit keluar (Expense) secara harian tanpa perlu pening kepala pasal database.

Tech Stack:

Framework: React (Vite) – untuk kelajuan development.

Styling: Tailwind CSS – untuk design yang mobile-responsive dengan cepat.

State Management: React Hooks (useState, useEffect).

Data Persistence: Browser LocalStorage.

Max 3 Core Features:

Smart Input Form: Satu form dengan toggle Income/Expense dan dropdown kategori tetap (fixed categories).

Live Balance Dashboard: Tiga kad ringkas kat atas yang tunjuk Total Balance, Total Income, dan Total Expense secara automatik.

History List: Senarai transaksi mengikut turutan (terbaru di atas) dengan butang Delete untuk setiap item.

Data Structure:

JavaScript
// Disimpan dalam satu array
{
  id: 1715347460, // Unique ID guna timestamp
  title: "Nasi Kandar",
  amount: 15.50,
  type: "expense", // atau "income"
  category: "Food",
  date: "10/05/2026"
}
Page Layout (Single Page):

Header: Title app yang kemas.

Summary Cards: Barisan 3 kotak (Balance, Income, Expense).

Input Section: Form untuk isi detail transaksi.

List Section: Senarai transaksi yang boleh di-scroll.

LocalStorage Plan:

Load: Masa app mula-mula buka, kita tarik data dari LocalStorage.

Save: Setiap kali user Add atau Delete item, kita auto-save array yang baru ke dalam LocalStorage.

Step-by-Step Build Order (2.5 Hours):

Phase 1 (30 min): Project setup & UI scaffolding (bina "rangka" app guna Tailwind).

Phase 2 (45 min): Form handling & State management (pastikan apa yang ditaip masuk ke dalam array).

Phase 3 (30 min): Dynamic Calculations (buat logic matematik untuk kira Balance/Income/Expense).

Phase 4 (30 min): LocalStorage Integration (bagi data "melekat" dalam browser).

Phase 5 (15 min): UI Polishing & Testing (check warna, spacing, dan responsiveness).
end
