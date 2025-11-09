# Akun Sistem Manajemen Human Capital

## Informasi Login

### Akun Administrator/HR
- **Nama Pengguna**: Siti Nurhaliza
- **Peran**: HR Manager
- **Departemen**: HR
- **Deskripsi**: Akun ini memiliki akses penuh ke sistem, termasuk manajemen karyawan, persetujuan cuti, dan statistik sistem.

### Akun Karyawan
- **Nama Pengguna**: Ahmad Fauzi
  - **Peran**: Software Engineer
  - **Departemen**: IT
  - **Deskripsi**: Akun ini memiliki akses terbatas hanya untuk pengajuan cuti dan melihat riwayat cuti pribadi.

- **Nama Pengguna**: Budi Santoso
  - **Peran**: Marketing Specialist
  - **Departemen**: Marketing
  - **Deskripsi**: Akun ini memiliki akses terbatas hanya untuk pengajuan cuti dan melihat riwayat cuti pribadi.

## Daftar Pengguna Lengkap

| ID | Nama | Email | Jabatan | Departemen | Sisa Cuti |
|----|------|-------|---------|------------|-----------|
| 1 | Ahmad Fauzi | ahmad@example.com | Software Engineer | IT | 8 hari |
| 2 | Siti Nurhaliza | siti@example.com | HR Manager | HR | 12 hari |
| 3 | Budi Santoso | budi@example.com | Marketing Specialist | Marketing | 5 hari |

## Fitur Berdasarkan Peran

### HR/Admin
- [x] Melihat dan mengelola data karyawan
- [x] Menambah, mengedit, dan menghapus data karyawan
- [x] Melihat dan menyetujui permohonan cuti
- [x] Melihat statistik cuti perusahaan
- [x] Melihat semua riwayat cuti karyawan

### Karyawan
- [x] Mengajukan permohonan cuti
- [x] Melihat riwayat cuti pribadi
- [x] Melihat sisa cuti tahunan
- [ ] Tidak dapat mengakses data karyawan lain
- [ ] Tidak dapat menyetujui permohonan cuti

## Catatan
- Sistem ini adalah prototipe berbasis frontend murni tanpa backend server
- Data disimpan secara sementara di localStorage browser
- Tidak ada otentikasi sebenarnya - cukup pilih peran dan pengguna saat login
- Gunakan informasi di atas saat menguji fungsionalitas sistem