package org.example.hcm.model

import kotlinx.serialization.Serializable

@Serializable
data class Karyawan(
    val id: String,
    val nama: String,
    val email: String,
    val jabatan: String,
    val departemen: String,
    private var saldoCuti: Int
) {
    fun getSaldoCuti(): Int = saldoCuti

    fun kurangiCuti(hari: Int) {
        if (hari <= saldoCuti) saldoCuti -= hari
        else throw IllegalArgumentException("Saldo cuti tidak mencukupi!")
    }

    fun tambahCuti(hari: Int) {
        saldoCuti += hari
    }

    fun info(): String {
        return "[$id] $nama ($jabatan - $departemen) | Email: $email | Sisa cuti: $saldoCuti hari"
    }
}