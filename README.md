# 📒 Buku Saku Keuangan Usaha

> Aplikasi web pencatatan keuangan usaha yang simpel dan praktis — dirancang khusus untuk **UMKM Resep Mom** oleh **Bicara Digital**. Catat pemasukan dan pengeluaran, pantau laba rugi, dan kelola keuangan usaha dari mana saja tanpa perlu keahlian akuntansi.

---

## 🌐 Live Preview

> _Tambahkan URL deployment di sini jika tersedia._

---

## 📋 Deskripsi Project

Banyak pelaku UMKM masih mencatat keuangan secara manual di buku tulis atau spreadsheet yang rumit. **Buku Saku Keuangan Usaha** hadir sebagai solusi digital yang ringan dan mudah digunakan — tanpa perlu install apapun, langsung bisa dipakai di browser.

Dibuat khusus untuk membantu **UMKM Resep Mom** dalam:
- Mencatat setiap transaksi pemasukan dan pengeluaran harian
- Memantau kondisi keuangan usaha secara real-time
- Membuat laporan keuangan sederhana tanpa ribet
- Mengelola keuangan multi-user dalam satu aplikasi

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 💰 **Pencatatan Transaksi** | Catat pemasukan dan pengeluaran dengan cepat dan mudah |
| 📊 **Dashboard Statistik** | Ringkasan keuangan — saldo, total pemasukan, dan pengeluaran secara visual |
| 📈 **Laporan Laba Rugi** | Laporan keuangan otomatis berdasarkan periode yang dipilih |
| 🏷️ **Kategori Transaksi** | Kelola kategori custom untuk pemasukan dan pengeluaran |
| 📅 **Multi Periode** | Filter dan lihat laporan per hari, bulan, atau tahun |
| 📤 **Export PDF/Excel** | Download laporan keuangan untuk arsip atau keperluan pajak |
| 🔔 **Notifikasi & Pengingat** | Pengingat untuk transaksi rutin atau catatan penting |
| 👥 **Multi User** | Dukungan beberapa akun pengguna dalam satu aplikasi |
| 💾 **Auto-save** | Data tersimpan otomatis di browser — aman dari refresh |

---

## 🛠️ Tech Stack

| Teknologi | Keterangan |
|-----------|------------|
| **Next.js** | Framework utama dengan App Router |
| **React** | UI library |
| **Tailwind CSS** | Utility-first CSS framework |
| **shadcn/ui** | Komponen UI modern |
| **TypeScript** | Type-safe di seluruh codebase |
| **localStorage** | Penyimpanan data lokal di browser |
| **Vercel** | Platform deployment |

---

## 📁 Struktur Project

```
buku-saku-keuangan-usaha/
├── app/
│   ├── page.tsx                    # Halaman utama / login
│   ├── layout.tsx                  # Root layout
│   ├── dashboard/
│   │   └── page.tsx                # Dashboard statistik keuangan
│   ├── transaksi/
│   │   └── page.tsx                # Pencatatan pemasukan & pengeluaran
│   ├── laporan/
│   │   └── page.tsx                # Laporan laba rugi per periode
│   └── kategori/
│       └── page.tsx                # Manajemen kategori transaksi
├── components/
│   ├── dashboard/
│   │   ├── summary-card.tsx        # Kartu ringkasan saldo
│   │   └── chart.tsx               # Grafik keuangan
│   ├── transaksi/
│   │   ├── form-transaksi.tsx      # Form input transaksi
│   │   └── list-transaksi.tsx      # Daftar transaksi
│   ├── laporan/
│   │   └── laporan-laba-rugi.tsx   # Komponen laporan
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── storage.ts                  # Helper localStorage
│   └── utils.ts
├── public/
└── README.md
```

---

## 🚀 Cara Menjalankan Project

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- Package manager: `pnpm`, `npm`, atau `yarn`

### Instalasi

```bash
# 1. Clone repository
git clone https://github.com/username/buku-saku-keuangan-usaha.git

# 2. Masuk ke folder project
cd buku-saku-keuangan-usaha

# 3. Install dependencies
pnpm install
# atau
npm install

# 4. Jalankan development server
pnpm dev
# atau
npm run dev
```

Buka di browser: `http://localhost:3000`

---

## 📦 Scripts

| Command | Fungsi |
|---------|--------|
| `pnpm dev` | Menjalankan development server |
| `pnpm build` | Build untuk production |
| `pnpm start` | Menjalankan production server |
| `pnpm lint` | Menjalankan ESLint |

---

## 🔄 Alur Penggunaan

```
1. Login / pilih akun pengguna
         ↓
2. Lihat Dashboard
   (Saldo, total pemasukan & pengeluaran bulan ini)
         ↓
3. Catat transaksi baru
   (Pilih jenis: pemasukan / pengeluaran, kategori, nominal, tanggal)
         ↓
4. Filter & pantau per periode
   (Harian / Bulanan / Tahunan)
         ↓
5. Lihat Laporan Laba Rugi
   (Otomatis dihitung dari transaksi yang tercatat)
         ↓
6. Export ke PDF / Excel
   (Untuk arsip, laporan pajak, atau evaluasi usaha)
```

---

## 📊 Fitur Dashboard

Dashboard menampilkan ringkasan keuangan secara sekilas:

- **Saldo Saat Ini** — total pemasukan dikurangi pengeluaran
- **Total Pemasukan** — akumulasi pemasukan dalam periode terpilih
- **Total Pengeluaran** — akumulasi pengeluaran dalam periode terpilih
- **Grafik Tren** — visualisasi pemasukan vs pengeluaran per periode
- **Transaksi Terakhir** — daftar transaksi terbaru

---

## 📅 Filter Periode

Semua laporan dan dashboard dapat difilter berdasarkan:

| Periode | Keterangan |
|---------|------------|
| **Harian** | Transaksi hari ini |
| **Mingguan** | 7 hari terakhir |
| **Bulanan** | Per bulan kalender |
| **Tahunan** | Per tahun penuh |
| **Custom** | Rentang tanggal bebas |

---

## 💾 Penyimpanan Data

Aplikasi ini menggunakan **localStorage** browser sebagai media penyimpanan:

- ✅ Data tersimpan otomatis setiap ada perubahan
- ✅ Data tetap ada meski browser ditutup dan dibuka kembali
- ✅ Tidak memerlukan koneksi internet setelah halaman dimuat
- ⚠️ Data bersifat lokal — tidak tersinkronisasi antar perangkat
- ⚠️ Hapus cache browser = data hilang, gunakan fitur Export sebagai backup

---

## 📤 Format Export

| Format | Konten |
|--------|--------|
| **PDF** | Laporan laba rugi siap cetak per periode |
| **Excel** | Data transaksi lengkap untuk analisis lebih lanjut |

---

## 👥 Fitur Multi User

Aplikasi mendukung beberapa akun pengguna dalam satu browser:
- Setiap user memiliki data keuangan yang terpisah
- Mudah berganti antar akun tanpa logout kompleks
- Cocok untuk usaha dengan beberapa kasir atau pengelola

---

## 🏢 Tentang

| | |
|--|--|
| **Klien** | UMKM Resep Mom |
| **Developer** | Bicara Digital |
| **Tahun** | 2025 |

**Bicara Digital** adalah tim pengembang digital yang berfokus pada solusi teknologi praktis untuk UMKM Indonesia.

---

## 📄 Lisensi

Copyright © 2024 **Bicara Digital** — All Rights Reserved.

Aplikasi ini merupakan **produk digital komersial** yang dibuat khusus untuk **UMKM Resep Mom**. Seluruh kode, desain, dan aset dilindungi hak cipta.

### ❌ Yang TIDAK diperbolehkan:
- Menyalin, mendistribusikan, atau menjual ulang kode ini
- Memodifikasi dan mengklaim sebagai karya sendiri
- Menggunakan untuk keperluan komersial tanpa izin tertulis

### 💼 Kontak & Layanan

Tertarik dengan solusi digital serupa untuk usaha Anda?

> 💬 **Bicara Digital**
> _https://wa.me/6282133467984_
