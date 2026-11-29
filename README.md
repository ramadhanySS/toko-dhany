# Furniro | Toko Dhany

Aplikasi storefront furnitur responsif yang dibuat menggunakan React, Vite, dan Tailwind CSS. Data produk dan kategori diambil dari [Fake Store API](https://fakestoreapi.com/).

## Fitur

- Halaman Home dengan produk, kategori, dan inspirasi.
- Shop dengan pencarian/filter, pagination, dan detail produk.
- Aksi produk: add to cart, compare, wishlist, dan share.
- Cart, compare, dan wishlist tersimpan terpisah untuk setiap akun pada browser yang digunakan.
- Login demo menggunakan Fake Store API.
- Halaman About dan Contact.

> Pendaftaran akun, login sosial, pemulihan kata sandi, dan pengiriman formulir Contact belum terhubung ke backend. Login yang tersedia menggunakan akun demo dari Fake Store API.

## Teknologi

- React
- Vite
- Tailwind CSS
- Fake Store API

## Menjalankan proyek

Pastikan Node.js dan npm sudah terpasang, lalu jalankan dari folder proyek:

```sh
npm install
npm run dev
```

Vite akan menampilkan alamat lokal aplikasi di terminal.

## Perintah lain

```sh
npm run build    # Membuat build produksi di folder dist
npm run lint     # Menjalankan Oxlint
npm run preview  # Menjalankan preview build produksi
```

Jalankan `npm run build` sebelum `npm run preview`.

## Rute aplikasi

| Rute | Halaman |
| --- | --- |
| `/` | Home |
| `/shop` | Shop |
| `/product/:id` | Detail produk |
| `/cart` | Keranjang |
| `/compare` | Perbandingan produk |
| `/wishlist` | Produk favorit |
| `/about` | About |
| `/contact` | Contact |
| `/login` | Login |
| `/register` | Register |

## Penyimpanan akun

Sesi login dan data belanja disimpan di `localStorage` browser. Cart, compare, dan wishlist diisolasi berdasarkan akun, sehingga akun lain di browser yang sama tidak melihat data tersebut. Data ini hanya tersedia di browser/perangkat tempat pengguna login; belum disinkronkan ke server.
