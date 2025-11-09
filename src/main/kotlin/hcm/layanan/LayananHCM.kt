package org.example.hcm.layanan

import org.example.hcm.model.*
import org.example.hcm.model.enums.*
import org.example.hcm.repository.*
import org.example.hcm.kebijakan.*
import java.time.LocalDate

class LayananHCM {
    private val daftarKaryawan = mutableMapOf<String, Karyawan>()
    private val daftarPermohonan = mutableListOf<PermohonanCuti>()
    private val daftarSaldoCuti = mutableMapOf<String, SaldoCuti>()

    private val kebijakanTahunan = KebijakanCutiTahunan()
    private val kebijakanSakit = KebijakanCutiSakit()
    private val repoKaryawan = RepositoriKaryawan()

    fun daftarkanKaryawan(nama: String, email: String, jabatan: String, departemen: String): Karyawan {
        val id = "K${(100..999).random()}"
        val karyawan = Karyawan(id, nama, email, jabatan, departemen, 12)
        daftarKaryawan[id] = karyawan
        daftarSaldoCuti[id] = SaldoCuti(id, LocalDate.now().year, 12)
        repoKaryawan.simpan(karyawan)
        return karyawan
    }

    fun lihatKaryawan(id: String): Karyawan? = daftarKaryawan[id]

    fun lihatSemuaKaryawan(): List<Karyawan> = daftarKaryawan.values.toList()

    fun ajukanCuti(idKaryawan: String, jenis: JenisCuti, mulai: String, selesai: String, alasan: String): PermohonanCuti {
        val karyawan = daftarKaryawan[idKaryawan] ?: throw IllegalArgumentException("Karyawan tidak ditemukan")
        val idPermohonan = "P${(1000..9999).random()}"
        val permohonan = PermohonanCuti(idPermohonan, idKaryawan, jenis, mulai, selesai, alasan, StatusCuti.MENUNGGU, LocalDate.now().toString())
        daftarPermohonan.add(permohonan)
        return permohonan
    }

    fun setujuiCuti(idPermohonan: String) {
        val perm = daftarPermohonan.find { it.id == idPermohonan } ?: return
        val karyawan = daftarKaryawan[perm.idKaryawan] ?: return
        val saldo = daftarSaldoCuti[perm.idKaryawan] ?: return

        val kebijakan = when (perm.jenisCuti) {
            JenisCuti.TAHUNAN -> kebijakanTahunan
            JenisCuti.SAKIT -> kebijakanSakit
            else -> kebijakanTahunan
        }

        if (kebijakan.validasiPermohonan(perm)) {
            saldo.gunakanCuti(perm.hitungJumlahHari())
            karyawan.kurangiCuti(perm.hitungJumlahHari())
            perm.setujui()
        } else perm.tolak("Tidak sesuai kebijakan cuti")

        println(perm.info())
    }

    fun tolakCuti(idPermohonan: String, alasan: String) {
        daftarPermohonan.find { it.id == idPermohonan }?.tolak(alasan)
    }

    fun riwayatCuti(karyawan: Karyawan): List<PermohonanCuti> =
        daftarPermohonan.filter { it.idKaryawan == karyawan.id }

    fun hitungSaldoCuti(idKaryawan: String): SaldoCuti? = daftarSaldoCuti[idKaryawan]
}
