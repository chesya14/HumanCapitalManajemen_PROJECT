package org.example.hcm.model

import org.example.hcm.enums.JenisCuti

data class PermohonanCuti(
    val id: String,
    val idKaryawan: String,
    val jenisCuti: JenisCuti,
    val tanggalMulai: String,
    val tanggalSelesai: String,
    val alasan: String,
    var status: String = "MENUNGGU",
    var catatan: String? = null
)
