package org.example.hcm.repository

import org.example.hcm.model.Karyawan

class RepositoriKaryawan {
    private val daftarKaryawan = mutableListOf<Karyawan>()

    fun tambah(karyawan: Karyawan) {
        daftarKaryawan.add(karyawan)
    }

    fun semua(): List<Karyawan> = daftarKaryawan

    fun cariBerdasarkanId(id: String): Karyawan? {
        return daftarKaryawan.find { it.id == id }
    }
}
