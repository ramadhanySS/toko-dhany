# Furniro | Toko Dhany

Aplikasi storefront furnitur responsif berbasis React dan Vite. Data katalog diambil dari
[Fake Store API](https://fakestoreapi.com/), sedangkan sesi dan data belanja demo disimpan
di `localStorage` browser.
Dan refetensi design dari
[eCommerce Website | Web Page Design | UI KIT | Interior Landing Page (Community)](https://www.figma.com/design/lbshOUn5YYGP9aTwydx4NV/eCommerce-Website-%7C-Web-Page-Design-%7C-UI-KIT-%7C-Interior-Landing-Page--Community-?node-id=0-1&t=iNkwlidJUzUpLk5D-0), sedangkan bagian login, register, dan Dashboard menggunakan STICH untuk mendesign tampilannya.

Demo : [Furniro | Toko Dhany](https://toko-dhany.netlify.app/)

## Fitur

- Beranda dengan katalog unggulan, kategori, dan section inspirasi.
- Pencarian, filter kategori, pagination, dan halaman detail produk.
- Keranjang belanja, wishlist, dan perbandingan produk.
- Checkout dalam mode demo beserta ringkasan pesanan.
- Halaman About dan Contact.
- Login pengguna melalui Fake Store API.
- Akun admin demo untuk mengakses dashboard dan pengelolaan katalog.
- CRUD produk demonstrasi terhadap endpoint Fake Store API.

## Teknologi

- React
- Vite
- Tailwind CSS
- Oxlint
- Fake Store API

## Persyaratan

- Node.js 20 atau versi yang lebih baru
- npm

## Instalasi dan menjalankan

Masuk ke folder proyek, kemudian jalankan:

```sh
cd toko-dhany
npm install
npm run dev
```

Secara default, Vite berjalan pada `http://localhost:3000`.

## Perintah proyek

```sh
npm run dev      # Menjalankan server pengembangan
npm run build    # Membuat build produksi ke folder dist
npm run lint     # Menjalankan pemeriksaan Oxlint
npm run preview  # Menjalankan hasil build secara lokal
```

## Akun demo admin

Gunakan akun berikut untuk membuka halaman admin:

| Email | Kata sandi |
| `john@gmail.com` | `johnd` | - User
| `admin@furniro.local` | `Admin123!` | - Admin

Setelah login, pengguna admin diarahkan ke `/admin/dashboard`.

## Rute aplikasi

| Rute | Halaman |
| --- | --- |
| `/` | Beranda |
| `/shop` | Katalog produk |
| `/product/:id` | Detail produk |
| `/cart` | Keranjang |
| `/checkout` | Checkout demo |
| `/compare` | Perbandingan produk |
| `/wishlist` | Produk favorit |
| `/about` | Tentang |
| `/contact` | Kontak |
| `/login` | Login |
| `/register` | Registrasi |
| `/admin/dashboard` | Dashboard admin |
| `/admin/products` | Pengelolaan produk admin |

## Penyimpanan data

- Sesi login disimpan dengan key `toko-dhany-auth-session`.
- Keranjang, wishlist, dan daftar perbandingan disimpan terpisah untuk setiap akun.
- Data akun dan belanja disimpan di `localStorage` pada browser perangkat pengguna.
- Data tidak disinkronkan ke database.

## Batasan demo

- Pendaftaran hanya mengirim data pengguna contoh ke Fake Store API; data formulir pengguna tidak dibuat sebagai akun permanen.
- Login sosial, pemulihan kata sandi, dan pengiriman formulir Contact belum terhubung ke backend.
- Operasi tambah, ubah, dan hapus produk adalah request demonstrasi ke Fake Store API.
- Perubahan produk dan transaksi tidak tersimpan permanen di server API.

## Penggunaan Chat Bot

- Jalankan server beckend dengan: 
    PORT=3002 node --env-file=server/.env ./server/server.js
- Jalankan Server frontend :
    npm run dev
