# Sistem Manajemen Human Capital (HCM) - Dokumentasi Proyek

## Daftar Isi
1. [Gambaran Umum Proyek](#gambaran-umum-proyek)
2. [Tumpukan Teknologi](#tumpukan-teknologi)
3. [Struktur Proyek](#struktur-proyek)
4. [Komponen Inti](#komponen-inti)
5. [Endpoint API](#endpoint-api)
6. [Model Data](#model-data)
7. [Logika Bisnis](#logika-bisnis)
8. [Pola Repository](#pola-repository)
9. [Sistem Kebijakan](#sistem-kebijakan)
10. [Pengujian](#pengujian)

## Gambaran Umum Proyek

Ini adalah sistem Manajemen Human Capital (HCM) yang dibangun dengan Kotlin dan Ktor. Sistem ini menyediakan endpoint API RESTful untuk mengelola data karyawan dan permohonan cuti. Sistem memungkinkan karyawan untuk mendaftar, mengajukan berbagai jenis cuti, dan melacak riwayat cuti mereka. Sistem juga mengimplementasikan sistem kebijakan yang memvalidasi permohonan cuti berdasarkan aturan perusahaan.

## Tumpukan Teknologi

- **Bahasa**: Kotlin (JVM 24)
- **Framework Web**: Ktor (versi 2.3.11)
- **Engine Server**: Netty
- **Serialisasi JSON**: kotlinx.serialization
- **Build Tool**: Gradle (Kotlin DSL)
- **Logging**: Logback
- **Pengujian**: JUnit 5

## Struktur Proyek

```
src/
├── main/
│   └── kotlin/
│       ├── Main.kt                    # Entry point aplikasi
│       └── hcm/                      # Paket HCM utama
│           ├── routes/               # Definisi route API
│           │   └── routes.kt
│           ├── layanan/              # Layer logika bisnis
│           │   └── LayananHCM.kt
│           ├── model/                # Model data
│           │   ├── enums/            # Enumerasi
│           │   │   ├── JenisCuti.kt
│           │   │   └── StatusCuti.kt
│           │   ├── Karyawan.kt       # Model karyawan
│           │   ├── PermohonanCuti.kt # Model permohonan cuti
│           │   └── SaldoCuti.kt      # Model saldo cuti
│           ├── repository/           # Layer persistensi data
│           │   ├── Repositori.kt
│           │   └── RepositoriKaryawan.kt
│           └── kebijakan/            # Sistem kebijakan
│               ├── KebijakanCuti.kt
│               ├── KebijakanCutiTahunan.kt
│               └── KebijakanCutiSakit.kt
└── test/
    └── kotlin/
        └── hcm/
            └── LayananHCMTest.kt     # Uji unit
```

## Komponen Inti

### 1. Aplikasi Utama (Main.kt)
Entry point utama dari aplikasi yang memulai server Ktor di port 8081. Aplikasi ini:
- Mengkonfigurasi negosiasi konten untuk serialisasi JSON
- Menyiapkan routing ke route HCM
- Menggunakan engine Netty untuk menangani permintaan HTTP

### 2. Layer Route (routes.kt)
Menangani endpoint API untuk:
- Manajemen karyawan (`/karyawan`)
- Manajemen cuti (`/cuti`)

Termasuk kelas data request untuk menangani input JSON:
- `KaryawanRequest`: Untuk pendaftaran karyawan
- `CutiRequest`: Untuk permohonan cuti

### 3. Layer Logika Bisnis (LayananHCM.kt)
Berisi logika bisnis inti:
- Pendaftaran dan pengambilan karyawan
- Pengajuan dan persetujuan cuti
- Manajemen saldo cuti
- Validasi kebijakan

### 4. Model Data
- `Karyawan`: Mewakili seorang karyawan dengan ID, nama, email, posisi, departemen
- `PermohonanCuti`: Mewakili permohonan cuti dengan tanggal, jenis, alasan, dan status
- `SaldoCuti`: Mengelola saldo dan pelacakan penggunaan cuti

## Endpoint API

### Manajemen Karyawan
- `GET /karyawan`: Mengambil semua karyawan
- `POST /karyawan`: Mendaftarkan karyawan baru

### Manajemen Cuti
- `POST /cuti/ajukan`: Mengajukan cuti
- `GET /cuti/riwayat/{id}`: Mendapatkan riwayat cuti untuk karyawan tertentu

## Model Data

### Model Karyawan (Karyawan.kt)
Mewakili seorang karyawan dengan properti berikut:
- `id`: Identifikasi unik (dihasilkan otomatis)
- `nama`: Nama
- `email`: Alamat email
- `jabatan`: Posisi pekerjaan
- `departemen`: Departemen
- `saldoCuti`: Saldo cuti yang tersedia

Menyediakan metode untuk mengelola saldo cuti dengan aman.

### Model Permohonan Cuti (PermohonanCuti.kt)
Mewakili permohonan cuti dengan:
- `id`: Identifikasi unik untuk permohonan
- `idKaryawan`: ID karyawan yang membuat permohonan
- `jenisCuti`: Jenis cuti (tahunan, sakit, tanpa bayar)
- `tanggalMulai`/`tanggalSelesai`: Tanggal mulai dan selesai
- `alasan`: Alasan cuti
- `status`: Status saat ini (menunggu, disetujui, ditolak)
- `tanggalDiajukan`: Tanggal saat permohonan diajukan

Menghitung jumlah hari untuk periode cuti.

### Model Saldo Cuti (SaldoCuti.kt)
Melacak penggunaan cuti untuk seorang karyawan:
- `idKaryawan`: ID karyawan
- `tahun`: Tahun dari saldo
- `kuotaTahunan`: Kuota cuti tahunan
- `terpakai`: Hari cuti yang telah digunakan

## Logika Bisnis

### Pendaftaran Karyawan
Sistem secara otomatis menghasilkan ID unik untuk setiap karyawan (format: K diikuti oleh 3 digit) dan memberi mereka saldo cuti awal sebesar 12 hari. Karyawan disimpan di koleksi dalam memori dan repositori.

### Proses Pengajuan Cuti
1. Karyawan dapat mengajukan berbagai jenis cuti
2. Permintaan disimpan dengan ID unik (format: P diikuti oleh 4 digit)
3. Permintaan dimulai dengan status 'MENUNGGU'
4. Sistem memvalidasi permintaan terhadap kebijakan perusahaan

### Proses Persetujuan Cuti
Sistem memvalidasi permintaan cuti terhadap kebijakan spesifik:
- Permintaan cuti tahunan divalidasi terhadap jumlah maksimum hari yang diizinkan
- Cuti sakit memiliki aturan validasi yang berbeda
- Jika valid, sistem mengurangi saldo cuti karyawan

## Pola Repository

### Interface (Repositori.kt)
Interface repository generik dengan operasi CRUD:
- `cariById`: Mencari berdasarkan ID
- `cariSemua`: Mencari semua
- `simpan`: Menyimpan entitas
- `hapus`: Menghapus berdasarkan ID

### Implementasi (RepositoriKaryawan.kt)
Implementasi konkret untuk entitas Karyawan dengan penyimpanan dalam memori menggunakan HashMap dan fungsi pencarian tambahan berdasarkan departemen.

## Sistem Kebijakan

### Kelas Dasar (KebijakanCuti.kt)
Kelas abstrak yang mendefinisikan kontrak untuk kebijakan cuti:
- `maksHariPerPermintaan`: Jumlah maksimum hari per permintaan
- `perluPersetujuan`: Apakah persetujuan diperlukan
- `validasiPermohonan`: Metode validasi
- `hitungPotongan`: Perhitungan untuk potongan

### Kebijakan Cuti Tahunan (KebijakanCutiTahunan.kt)
- Maksimum 12 hari per permintaan
- Memerlukan persetujuan
- Memotong jumlah hari aktual dari saldo

### Kebijakan Cuti Sakit (KebijakanCutiSakit.kt)
- Maksimum 30 hari per permintaan
- Tidak memerlukan persetujuan
- Tidak ada potongan dari saldo

## Enum

### Jenis Cuti (JenisCuti.kt)
- `TAHUNAN`: Cuti tahunan
- `SAKIT`: Cuti sakit
- `TANPA_BAYAR`: Cuti tanpa bayar

### Jenis Status (StatusCuti.kt)
- `MENUNGGU`: Menunggu
- `DISETUJUI`: Disetujui
- `DITOLAK`: Ditolak

## Pengujian

Proyek ini menyertakan uji unit untuk logika bisnis utama di `LayananHCMTest.kt`:
- Uji pendaftaran karyawan
- Uji pengajuan cuti
- Uji persetujuan cuti
- Uji penolakan cuti

Uji memverifikasi bahwa semua operasi CRUD berfungsi dengan benar dan aturan bisnis diterapkan dengan tepat.

## Dependensi

Proyek ini menggunakan:
- Ktor untuk framework web dan penanganan HTTP
- Kotlinx.serialization untuk pemrosesan JSON
- Netty sebagai engine server yang mendasarinya
- JUnit untuk pengujian
- Logback untuk logging

## Konfigurasi

Konfigurasi build (build.gradle.kts) menentukan:
- Versi Kotlin 2.2.0
- JVM toolchain 24 (Java 24)
- Dependensi Ktor server
- Plugin serialisasi
- JUnit 5 untuk pengujian

## Menjalankan Aplikasi

Untuk menjalankan aplikasi:
1. Pastikan Java 24 terinstal
2. Jalankan `gradlew run` di direktori root proyek
3. Server akan dimulai di port 8081
4. Endpoint API akan tersedia di http://localhost:8081

## Pola Arsitektur

Aplikasi mengikuti arsitektur berlapis:
1. **Layer Presentasi**: Route API dan penanganan HTTP
2. **Layer Logika Bisnis**: Kelas layanan dengan aturan bisnis
3. **Layer Data**: Model dan repositori
4. **Layer Kebijakan**: Penegakan aturan bisnis

Pemisahan ini memastikan kemudahan pemeliharaan dan pengujian aplikasi.