package org.example.hcm.model

data class SaldoCuti(
    val idKaryawan: String,
    val tahun: Int,
    val kuotaTahunan: Int,
    var terpakai: Int = 0
) {
    val tersisa: Int
        get() = kuotaTahunan - terpakai

    fun getHariTersisa(): Int = tersisa

    fun gunakanCuti(hari: Int) {
        if (hari <= tersisa) terpakai += hari
        else throw IllegalArgumentException("Cuti melebihi sisa kuota!")
    }
}