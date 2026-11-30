# Deepspace Store

Aplikasi toko merchandise sederhana bertema Love and Deepspace yang dibuat menggunakan React Native dan Expo.

## Deskripsi Aplikasi

Deepspace Store merupakan aplikasi mobile yang menampilkan berbagai merchandise bertema Love and Deepspace. Aplikasi ini dibuat untuk mempelajari penggunaan komponen React Native dalam menampilkan produk, melakukan pencarian, filter kategori, sorting, serta mengubah tampilan daftar produk.

## Fitur Aplikasi

- Menampilkan produk menggunakan FlatList
- Menggunakan komponen ProductCard
- Pencarian produk berdasarkan nama atau kategori
- Filter produk berdasarkan kategori
- Sorting produk berdasarkan:
  - Default
  - Harga termurah
  - Harga termahal
  - Rating tertinggi
- Grid View (2 kolom)
- List View (1 kolom)
- SectionList untuk mengelompokkan produk berdasarkan kategori
- Pull-to-refresh
- Menampilkan pesan jika produk tidak ditemukan

## Teknologi yang Digunakan

- React Native
- Expo
- JavaScript
- FlatList
- SectionList
- useState

## Cara Menjalankan Aplikasi

1. Clone repository ini:

   ```bash
   git clone https://github.com/Cecilia186/P06-DeepspaceStore.git
   ```

2. Masuk ke folder project:

   ```bash
   cd P06-DeepspaceStore
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npx expo start
   ```

5. Buka aplikasi menggunakan Expo Go.

## Struktur Folder

```text
P06-DeepspaceStore/
├── App.js
├── components/
│   └── ProductCard.js
├── assets/
├── package.json
└── README.md
```

## Tujuan

Project ini dibuat untuk memenuhi tugas mata kuliah Pemrograman Mobile serta mempelajari penggunaan React Native, pengelolaan state, komponen, list, search, filter, sorting, dan pembuatan tampilan aplikasi mobile.