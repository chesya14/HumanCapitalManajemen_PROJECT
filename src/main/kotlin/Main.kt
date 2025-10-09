package org.example.hcm

import org.example.hcm.enums.JenisCuti
import org.example.hcm.layanan.LayananHCM

fun main() {
    println("======================================")
    println("  SISTEM HUMAN CAPITAL MANAGEMENT (HCM)")
    println("======================================")

    val layanan = LayananHCM()

    // Registrasi beberapa karyawan
    val karyawan1 = layanan.daftarkanKaryawan(
        nama = "Muhammad Putra Nugraha",
        email = "putra@company.com",
        jabatan = "Software Engineer"
    )

    val karyawan2 = layanan.daftarkanKaryawan(
        nama = "Chesya Kinanti",
        email = "chesya@company.com",
        jabatan = "HR Manager"
    )

    println("\n>> Daftar Karyawan:")
    layanan.lihatSemuaKaryawan().forEachIndexed { index, karyawan ->
        println("  ${index + 1}. ${karyawan.nama} - ${karyawan.jabatan}")
    }

    // Karyawan 1 mengajukan cuti tahunan
    val permohonan1 = layanan.ajukanCuti(
        idKaryawan = karyawan1.id,
        jenis = JenisCuti.TAHUNAN,
        mulai = "2025-10-10",
        selesai = "2025-10-12",
        alasan = "Liburan keluarga"
    )

    // Karyawan 2 mengajukan cuti sakit
    val permohonan2 = layanan.ajukanCuti(
        idKaryawan = karyawan2.id,
        jenis = JenisCuti.SAKIT,
        mulai = "2025-10-09",
        selesai = "2025-10-11",
        alasan = "Demam dan flu"
    )

    println("\n>> Daftar Permohonan Cuti:")
    layanan.lihatSemuaPermohonan().forEach {
        println("  ${it.idKaryawan} - ${it.jenisCuti} (${it.status})")
    }

    // Admin menyetujui permohonan pertama
    layanan.setujuiCuti(permohonan1.id)

    // Admin menolak permohonan kedua
    layanan.tolakCuti(permohonan2.id, "Butuh surat dokter")

    println("\n>> Status Setelah Diproses:")
    layanan.lihatSemuaPermohonan().forEach {
        println("  ${it.jenisCuti}: ${it.status}")
    }

    println("\n>> Sisa Saldo Cuti:")
    println("  ${karyawan1.nama}: ${layanan.hitungSaldoCuti(karyawan1.id).getHariTersisa()} hari")
    println("  ${karyawan2.nama}: ${layanan.hitungSaldoCuti(karyawan2.id).getHariTersisa()} hari")

    println("\n======================================")
    println("     SELESAI MENJALANKAN PROGRAM HCM")
    println("======================================")
}
