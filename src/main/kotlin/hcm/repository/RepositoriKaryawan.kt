package org.example.hcm.repository

import org.example.hcm.model.Karyawan

class RepositoriKaryawan : Repositori<Karyawan> {
    private val data = mutableMapOf<String, Karyawan>()

    override fun cariById(id: String): Karyawan? = data[id]

    override fun cariSemua(): List<Karyawan> = data.values.toList()

    override fun simpan(entitas: Karyawan): Karyawan {
        data[entitas.id] = entitas
        return entitas
    }

    override fun hapus(id: String): Boolean = data.remove(id) != null

    fun cariByDepartemen(departemen: String): List<Karyawan> {
        return data.values.filter { it.departemen == departemen }
    }
}
