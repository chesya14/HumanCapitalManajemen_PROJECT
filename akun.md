# Informasi Akun Sistem Manajemen Human Capital

## Login Demo

Berikut adalah informasi akun demo yang dapat digunakan untuk mengakses sistem:

### Akun HR/Admin
- **Nama Lengkap**: Siti Nurhaliza
- **Email**: siti@example.com
- **Username**: siti@example.com
- **Password**: sitipass
- **Peran**: HR Manager
- **Departemen**: HR
- **Akses**: Full akses (manajemen karyawan, persetujuan cuti, laporan)

### Akun Karyawan
1. **Nama Lengkap**: Ahmad Fauzi
   - **Email**: ahmad@example.com
   - **Username**: ahmad@example.com
   - **Password**: ahmadpass
   - **Peran**: Software Engineer
   - **Departemen**: IT
   - **Akses**: Pengajuan cuti, melihat riwayat cuti pribadi

2. **Nama Lengkap**: Budi Santoso
   - **Email**: budi@example.com
   - **Username**: budi@example.com
   - **Password**: budipass
   - **Peran**: Marketing Specialist
   - **Departemen**: Marketing
   - **Akses**: Pengajuan cuti, melihat riwayat cuti pribadi

## Panduan Login

### Untuk Mengakses Sistem:
1. Buka halaman login sistem
2. Masukkan username (email) dan password
3. Klik tombol "Masuk"
4. Sistem akan mengarahkan Anda ke dashboard sesuai peran Anda

## Perbedaan Fitur Berdasarkan Peran

### HR/Admin:
- **Dashboard HR**: Menampilkan statistik perusahaan, permohonan cuti menunggu dari semua karyawan, dan laporan cuti keseluruhan
- **Manajemen Karyawan**: Dapat melihat, menambah, mengedit, dan menghapus data karyawan
- **Persetujuan Cuti**: Dapat melihat dan menyetujui/menolak semua permohonan cuti dari karyawan
- **Laporan Cuti**: Dapat melihat data cuti semua karyawan dan statistik cuti perusahaan
- **Statistik**: Akses ke berbagai statistik dan metrik perusahaan terkait cuti dan karyawan

### Karyawan:
- **Dashboard Karyawan**: Menampilkan informasi cuti pribadi, sisa cuti tahunan, dan status pengajuan cuti terbaru
- **Pengajuan Cuti**: Dapat mengajukan permohonan cuti (tahunan, sakit, tanpa bayar)
- **Riwayat Cuti Pribadi**: Hanya dapat melihat riwayat cuti yang diajukan sendiri
- **Informasi Pribadi**: Dapat melihat sisa cuti tahunan dan detail riwayat cuti pribadi
- **Akses Terbatas**: Tidak dapat mengakses data karyawan lain atau menyetujui cuti

## Hak Akses Berdasarkan Peran:

#### HR/Admin:
- [x] Mengelola data karyawan (tambah, edit, hapus)
- [x] Melihat daftar semua karyawan
- [x] Menyetujui/menolak permohonan cuti dari semua karyawan
- [x] Melihat statistik cuti perusahaan
- [x] Mengakses laporan dan dashboard HR
- [x] Melihat semua riwayat cuti karyawan
- [x] Akses ke semua fitur sistem

#### Karyawan:
- [x] Mengajukan permohonan cuti
- [x] Melihat riwayat cuti pribadi
- [x] Melihat sisa cuti tahunan
- [x] Mengakses dashboard karyawan
- [ ] Tidak dapat mengakses data karyawan lain
- [ ] Tidak dapat menyetujui/menolak permohonan cuti
- [ ] Tidak dapat mengakses fitur manajemen karyawan
- [ ] Hanya dapat melihat informasi terkait diri sendiri

## Catatan Penting

- Sistem ini adalah prototipe berbasis frontend murni tanpa backend server sebenarnya
- Data login disimpan secara lokal dan tidak ada proses otentikasi server sebenarnya
- Password hanya digunakan untuk tujuan demo dan tidak disimpan secara aman
- Sistem ini digunakan untuk demonstrasi fungsionalitas aplikasi
- Dalam implementasi produksi, proses otentikasi akan dilakukan melalui server backend