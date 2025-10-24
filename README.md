# Dapur Buzzer Frontend (Nuxt 3)

Proyek frontend untuk aplikasi Dapur Buzzer, dibangun dengan Nuxt 4, TypeScript, dan Tailwind CSS. Aplikasi ini memiliki halaman CMS sederhana untuk mengelola banner slider dan halaman beranda yang menampilkan banner aktif dari API.

## Fitur

- Banner slider dinamis di beranda, mengambil data dari API dan hanya menampilkan banner aktif.
- Halaman CMS untuk daftar, tambah, edit, ubah status aktif/non-aktif, dan hapus banner.
- Kompresi gambar sisi-klien sebelum unggah untuk menghemat bandwidth.
- Styling dengan Tailwind CSS.
- Auto-import composables dan lifecycle Nuxt.

## Persiapan

Pastikan menginstal dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Server Pengembangan

Jalankan server pengembangan di `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Produksi

Build aplikasi untuk produksi:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Pratinjau build produksi secara lokal:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Lihat dokumentasi [deployment Nuxt](https://nuxt.com/docs/getting-started/deployment) untuk informasi lebih lanjut.

## Konfigurasi API

- Basis URL API diatur melalui `nuxt.config.ts`:

```ts
runtimeConfig: {
  public: {
    BASE_API_URL: 'https://be-dapur-buzzer.vercel.app/',
  },
}
```

- Komposable `useApi` menggunakan nilai ini untuk memanggil endpoint, misalnya:
  - GET daftar banner: `GET /api/sliders`
  - GET detail banner: `GET /api/sliders/:id`
  - POST buat banner: `POST /api/sliders`
  - PUT update banner: `PUT /api/sliders/:id`
  - PATCH ubah status aktif: `PATCH /api/sliders/:id` body `{ active: boolean }`
  - DELETE hapus banner: `DELETE /api/sliders/:id`

## Struktur Proyek Singkat

- `app/components/pages/home/banner/index.vue` — Komponen slider di beranda, memuat banner via `useBanners().list()` dan menampilkan skeleton saat loading.
- `app/pages/cms/banners` — Halaman CMS untuk daftar dan aksi banner.
- `app/components/cms/BannerForm.vue` — Form tambah/edit banner dengan validasi dimensi dan kompresi gambar.
- `app/composables/useBanners.ts` — Komposable CRUD banner yang berinteraksi dengan API.
- `app/composables/useApi.ts` — Helper pemanggilan API berbasis `runtimeConfig.public.BASE_API_URL`.

## Alur Kerja Banner

1. Admin mengelola banner di halaman CMS.
2. Gambar dikompresi di sisi klien dan dikirim sebagai base64 (tipe `image/jpeg`).
3. Halaman beranda memuat banner aktif dan melakukan rotasi otomatis setiap 4 detik.
4. Skeleton tampil saat data/gambar belum siap.

## Skrip NPM

- `dev` — Menjalankan server pengembangan Nuxt.
- `build` — Build untuk produksi.
- `preview` — Menjalankan preview build produksi secara lokal.

## Catatan Pengembangan

- Dimensi banner yang direkomendasikan: 2274x1488 (wajib pada upload di CMS).
- Pastikan gambar yang ditampilkan publik dapat diakses oleh klien (URL absolut atau path publik).
- Gunakan Tailwind utility class untuk konsistensi tampilan.
