package org.example.hcm.model

import org.example.hcm.model.enums.*
import org.example.hcm.model.enums.JenisCuti
import org.example.hcm.model.enums.StatusCuti

class PermohonanCuti(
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
        // simulasi sederhana (tanpa parsing tanggal)
        val start = tanggalMulai.takeLast(2).toInt()
        val end = tanggalSelesai.takeLast(2).toInt()
        return (end - start + 1).coerceAtLeast(1)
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
