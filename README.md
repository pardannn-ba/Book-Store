# bookstore-ui

Front-end React + Vite + Tailwind CSS untuk Mini Project Kelompok — Toko Buku.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Lalu buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

## Struktur Project

```
bookstore-ui/
├── src/
│   ├── components/
│   │   ├── Modal.jsx              # wrapper modal generik (overlay, klik luar, Esc)
│   │   ├── BookFormModal.jsx      # form Tambah & Edit buku
│   │   ├── DeleteConfirmModal.jsx # modal konfirmasi hapus
│   │   ├── BookCard.jsx           # kartu katalog satu buku
│   │   └── BookGrid.jsx           # grid daftar buku + empty state
│   ├── data/
│   │   └── books.js               # data dummy awal (useState)
│   ├── utils/
│   │   └── formatRupiah.js        # format harga ke "Rp 85.000"
│   ├── App.jsx                    # state utama (CRUD) & kontrol modal
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
└── vite.config.js
```

## Alur Data (semua di useState, belum terhubung ke backend)

- `books` menyimpan array buku `{ id, title, author, year, price }`.
- **Tambah**: klik "+ Tambah Buku" → `BookFormModal` terbuka kosong → submit memanggil
  `handleSaveBook` yang menambah buku baru ke `books` dengan `id` baru (`Date.now()`).
- **Edit**: klik "Edit" pada kartu → `BookFormModal` terbuka dengan data lama terisi →
  submit memanggil `handleSaveBook` yang mengganti buku dengan `id` yang sama.
- **Hapus**: klik "Hapus" → `DeleteConfirmModal` terbuka → "Ya, Hapus" memanggil
  `handleConfirmDelete` yang memfilter buku tersebut keluar dari `books`.

## Konsep Desain

Setiap buku ditampilkan sebagai "kartu katalog perpustakaan" (nomor katalog, lubang
pukul di pojok, garis putus-putus seperti kartu indeks lama) di atas latar navy,
dengan aksen warna kuningan (brass) untuk tombol utama.

## Langkah Berikutnya

Minggu depan project ini akan dihubungkan ke `bookstore-api` (Express.js) — `books`
di `useState` akan digantikan oleh data dari API (fetch/axios).
