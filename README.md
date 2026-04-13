# Aplikasi Forum Diskusi

Aplikasi forum diskusi berbasis React + Redux yang menggunakan Dicoding Forum API.

## Fitur Utama

- Register akun
- Login akun
- Menampilkan daftar thread
- Menampilkan detail thread dan komentar
- Membuat thread baru (autentikasi)
- Menambahkan komentar (autentikasi)
- Loading indicator saat request API berjalan

## Fitur Tambahan

- Vote thread dan komentar
- Halaman leaderboard
- Filter thread berdasarkan kategori

## Tech Stack

- React (CRA)
- Redux Toolkit
- React Router DOM
- React Hook Form
- ESLint + eslint-config-dicodingacademy
- Jest + React Testing Library
- Cypress

## Automation Testing

- Unit test reducer dan thunk: Jest
- Component test: React Testing Library
- End-to-End test login: Cypress

Perintah menjalankan testing:

```bash
npm test
```

```bash
npm run test:ci
```

```bash
npm run e2e
```

## CI/CD

- Continuous Integration: GitHub Actions di `.github/workflows/ci.yml`
- Continuous Deployment target: Vercel (konfigurasi `vercel.json`)

Lampiran screenshot bukti CI/CD dan branch protection disiapkan pada folder:

- `docs/cicd`

## Menjalankan Proyek

1. Install dependencies

```bash
npm install
```

2. Jalankan mode development

```bash
npm start
```

3. Build production

```bash
npm run build
```

4. Jalankan lint

```bash
npm run lint
```

## Struktur Folder Singkat

- `src/api`: API layer
- `src/state`: Redux slices dan async thunks
- `src/components`: komponen reusable
- `src/pages`: halaman aplikasi
- `src/app`: konfigurasi store

## Catatan

- Aplikasi menggunakan endpoint eksternal Dicoding Forum API.
- Jika endpoint API sedang bermasalah dari sisi jaringan/server, aplikasi akan menampilkan pesan error pada UI.
