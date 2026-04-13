# Bukti CI/CD dan Branch Protection

Panduan ini dipakai untuk menghasilkan bukti yang diminta reviewer:

- 1_ci_check_error.png
- 2_ci_check_pass.png
- 3_branch_protection.png

## A. Persiapan Repository

1. Push proyek ini ke repository GitHub.
2. Pastikan branch utama bernama `main` atau `master`.
3. Pastikan workflow CI sudah ada di `.github/workflows/ci.yml`.

## B. Ambil Screenshot 1 (CI Check Error)

Tujuan: menunjukkan check CI gagal.

1. Buat branch baru, misalnya `proof/ci-fail`.
2. Sengaja buat 1 test gagal.
	Contoh paling aman: ubah expected pada salah satu file test.
3. Commit dan push branch tersebut.
4. Buka Pull Request ke `main` atau `master`.
5. Tunggu GitHub Actions berjalan dan status menjadi gagal.
6. Screenshot bagian PR yang menunjukkan check merah (failed).
7. Simpan sebagai `1_ci_check_error.png` di folder ini.

## C. Ambil Screenshot 2 (CI Check Pass)

Tujuan: menunjukkan check CI lulus.

1. Pada branch yang sama, perbaiki test yang sengaja digagalkan tadi.
2. Commit dan push perbaikan.
3. Tunggu workflow CI selesai dengan status hijau (passed).
4. Screenshot bagian PR yang menunjukkan check hijau (passed).
5. Simpan sebagai `2_ci_check_pass.png` di folder ini.

## D. Aktifkan Branch Protection

Tujuan: merge ke branch utama wajib lolos check.

1. Buka repository di GitHub.
2. Masuk ke `Settings` -> `Branches`.
3. Klik `Add branch protection rule`.
4. Isi branch name pattern: `main` (atau `master`).
5. Aktifkan opsi berikut:
	- `Require a pull request before merging`
	- `Require status checks to pass before merging`
	- Pilih workflow check `CI`.
6. Save rule.

## E. Ambil Screenshot 3 (Branch Protection)

1. Buka halaman Pull Request yang belum merge.
2. Pastikan ada indikator bahwa branch protection aktif
	(misalnya merge diblokir jika syarat belum terpenuhi).
3. Screenshot area tersebut.
4. Simpan sebagai `3_branch_protection.png` di folder ini.

## F. Deploy ke Vercel (Continuous Deployment)

1. Login ke Vercel.
2. Klik `Add New...` -> `Project`.
3. Import repository GitHub proyek ini.
4. Framework preset: `Create React App`.
5. Build command: `npm run build`.
6. Output directory: `build`.
7. Klik `Deploy`.
8. Simpan URL Vercel untuk dicantumkan di catatan submission.

## G. Isi Folder Bukti

Simpan screenshot sesuai format penilaian di folder ini:

- 1_ci_check_error.png
- 2_ci_check_pass.png
- 3_branch_protection.png

## Catatan

- Screenshot diambil dari repository GitHub Anda.
- Untuk branch protection, aktifkan protection pada branch master atau main.
- Sertakan URL Vercel aplikasi pada catatan submission.
