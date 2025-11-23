package org.example.hcm.model

import kotlinx.serialization.Serializable
import org.example.hcm.model.enums.*
import org.example.hcm.model.enums.JenisCuti
import org.example.hcm.model.enums.StatusCuti
import java.time.LocalDate
import java.time.format.DateTimeFormatter

@Serializable
data class PermohonanCuti(
    val id: String,
    val idKaryawan: String,
    val jenisCuti: JenisCuti,
    val tanggalMulai: String,
    val tanggalSelesai: String,
    val alasan: String,
    var status: StatusCuti = StatusCuti.MENUNGGU,
    val tanggalDiajukan: String
) {
    fun hitungJumlahHari(): Int {
        try {
            // Format tanggal diharapkan dalam format "yyyy-MM-dd"
            val formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd")
            val tglMulai = LocalDate.parse(tanggalMulai, formatter)
            val tglSelesai = LocalDate.parse(tanggalSelesai, formatter)
            val durasi = java.time.temporal.ChronoUnit.DAYS.between(tglMulai, tglSelesai) + 1
            return durasi.toInt().coerceAtLeast(1)
        } catch (e: Exception) {
            // Jika format tanggal tidak valid, kembalikan default 1 hari
            println("Format tanggal tidak valid: ${e.message}. Menggunakan durasi 1 hari.")
            return 1
        }
    }

    fun setujui() {
        status = StatusCuti.DISETUJUI
    }

    fun tolak(alasan: String) {
        println("Permohonan cuti $id ditolak: $alasan")
        status = StatusCuti.DITOLAK
    }

    fun info(): String {
        return "[$id] Karyawan: $idKaryawan | Jenis: $jenisCuti | Durasi: ${hitungJumlahHari()} hari | Status: $status"
    }
}
