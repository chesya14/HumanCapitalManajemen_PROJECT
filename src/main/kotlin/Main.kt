package org.example

import org.example.hcm.layanan.LayananHCM
import org.example.hcm.model.enums.*

fun main() {
    println("=== SISTEM HUMAN CAPITAL MANAGEMENT ===\n")

    val layanan = LayananHCM()

    val k1 = layanan.daftarkanKaryawan("Ani", "ani@hcm.com", "Staff HR", "HRD")
    val k2 = layanan.daftarkanKaryawan("Budi", "budi@hcm.com", "Teknisi", "Engineering")

    println("Data Karyawan:")
    layanan.lihatSemuaKaryawan().forEach { println(it.info()) }

    println("\n=== Pengajuan Cuti ===")
    val c1 = layanan.ajukanCuti(k1.id, JenisCuti.TAHUNAN, "2025-10-10", "2025-10-12", "Liburan keluarga")
    val c2 = layanan.ajukanCuti(k2.id, JenisCuti.SAKIT, "2025-10-09", "2025-10-09", "Sakit flu")

    layanan.setujuiCuti(c1.id)
    layanan.setujuiCuti(c2.id)

    println("\n=== Riwayat Cuti Ani ===")
    layanan.riwayatCuti(k1.id).forEach { println(it.info()) }

    println("\n=== Sisa Cuti Ani: ${layanan.hitungSaldoCuti(k1.id)?.tersisa} hari ===")
}
