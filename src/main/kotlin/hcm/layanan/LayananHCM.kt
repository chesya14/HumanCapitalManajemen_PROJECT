package org.example.hcm.layanan

import org.example.hcm.model.*
import org.example.hcm.model.enums.*
import org.example.hcm.repository.*
import org.example.hcm.kebijakan.*
import java.time.LocalDate

class LayananHCM {
    private val daftarKaryawan = mutableMapOf<String, Karyawan>()
    private val daftarPermohonan = mutableListOf<PermohonanCuti>()

    fun daftarkanKaryawan(nama: String, email: String, jabatan: String, departemen: String): Karyawan {
        val id = "K${(100..999).random()}"
        val karyawan = Karyawan(id, nama, email, jabatan, departemen, 12)
        daftarKaryawan[id] = karyawan
        return karyawan
    }

    fun lihatKaryawan(id: String): Karyawan? = daftarKaryawan[id]

    fun lihatSemuaKaryawan(): List<Karyawan> = daftarKaryawan.values.toList()

    fun ajukanCuti(
        idKaryawan: String,
        jenis: JenisCuti,
        mulai: String,
        selesai: String,
        alasan: String
    ): PermohonanCuti {
        val karyawan = daftarKaryawan[idKaryawan] ?: throw IllegalArgumentException("Karyawan tidak ditemukan")
        val idPermohonan = "P${(1000..9999).random()}"
        val permohonan = PermohonanCuti(idPermohonan, idKaryawan, jenis, mulai, selesai, alasan, StatusCuti.MENUNGGU, LocalDate.now().toString())
        daftarPermohonan.add(permohonan)
        return permohonan
    }

    fun riwayatCuti(karyawan: Karyawan): List<PermohonanCuti> =
        daftarPermohonan.filter { it.idKaryawan == karyawan.id }
}